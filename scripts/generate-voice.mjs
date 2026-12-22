#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const args = process.argv.slice(2).filter((arg) => arg !== "--");
const slug = args[0] || "redis-caching-explained";

const jsonPath = path.join(rootDir, "reels", slug, "reel.json");
const pubJsonPath = path.join(rootDir, "public", "reels", slug, "reel.json");

if (!fs.existsSync(jsonPath) && !fs.existsSync(pubJsonPath)) {
  console.error(`❌ reel.json not found for slug: "${slug}"`);
  process.exit(1);
}

const activeJsonPath = fs.existsSync(jsonPath) ? jsonPath : pubJsonPath;
const reelData = JSON.parse(fs.readFileSync(activeJsonPath, "utf-8"));
const scenes = reelData.scenes || [];
const rawVoiceoverText = (reelData.voiceover?.text || reelData.meta?.voiceover?.text || "").trim();
const hasPerSceneVoice = scenes.some((s) => typeof s.voice === "string" && s.voice.trim().length > 0);
const usesContinuousVoiceover = Boolean(rawVoiceoverText && !hasPerSceneVoice);

if (scenes.length === 0 && !rawVoiceoverText) {
  console.error(`❌ No scenes or voiceover.text found in reel "${slug}".`);
  process.exit(1);
}

// Split continuous voiceover.text into crisp natural sentence units when per-scene voices are omitted
function splitVoiceoverIntoSegments(voText) {
  const sentences = voText
    .replace(/\s+/g, " ")
    .split(/(?<=[!?.\u2014])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const out = [];
  for (const s of sentences) {
    if (s.length > 140 && s.includes(",")) {
      const parts = s.split(/(?<=,)\s+/);
      let buf = "";
      for (const p of parts) {
        if ((buf + " " + p).trim().length > 110 && buf) {
          out.push(buf.trim());
          buf = p;
        } else {
          buf = (buf + " " + p).trim();
        }
      }
      if (buf) out.push(buf);
    } else {
      out.push(s);
    }
  }
  return out;
}

const ttsSegments = usesContinuousVoiceover
  ? splitVoiceoverIntoSegments(rawVoiceoverText).map((text, idx) => ({ id: `seg-${idx + 1}`, type: "vo", voice: text }))
  : scenes;

const hasForce = process.argv.includes("--force");
const existingVoice =
  fs.existsSync(path.join(rootDir, "public", "reels", slug, "voice.mp3")) ||
  fs.existsSync(path.join(rootDir, "reels", slug, "voice.mp3"));

if (existingVoice && !hasForce) {
  console.log(`ℹ️ Existing voice.mp3 found for "${slug}". Skipping TTS overwrite (use --force to overwrite).`);
  process.exit(0);
}

console.log(`\n🎙️ =======================================================`);
console.log(`🎙️ Voice-First Pipeline: Generating Audio for "${slug}"`);
console.log(`   Scenes: ${scenes.length} | Voice-driven dynamic timestamps`);
console.log(`=======================================================\n`);

const tempDir = path.join("/tmp", `remotion_voice_${Date.now()}`);
fs.mkdirSync(tempDir, { recursive: true });

const wordsList = [];
const sceneAudioFiles = [];

// Voice selection: CLI param > meta.voice > Gemini Commercial-1 > Sarvam Rohan > EdgeTTS Madhur
const requestedVoice = (
  args.find((a) => a.startsWith("--voice="))?.split("=")[1] ||
  reelData.meta?.voice ||
  (process.env.GEMINI_API_KEY
    ? "en-in-commercial-1"
    : process.env.SARVAM_API_KEY
      ? "rohan"
      : "hi-IN-MadhurNeural")
).trim();

const speedMultiplier = parseFloat(reelData.meta?.voiceSpeed || 0.95);
const rateWpm = Math.round(180 * speedMultiplier);
const openaiVoices = ["alloy", "echo", "fable", "onyx", "nova", "shimmer"];
const isOpenAIVoice = openaiVoices.includes(requestedVoice.toLowerCase());

const ELEVENLABS_VOICES = {
  liam: "TX3LPaxmHKxFdv7VOQHJ",
  charlie: "IKne3meq5aSn9XLyUdCD",
  chris: "iP95p4xoKVk53GoZ742B",
  adam: "pNInz6obpgDQGcFmaJgB",
  george: "JBFqnCBsd6RMkjVDRZzb",
  callum: "N2lVS1w4EtoT3dr4eOWO",
  will: "bIHbv24MWmeRgasZH58o",
  eric: "cjVigY5qzO86Huf0OWal",
  brian: "nPczCjzI2devNBz1zQrb",
  daniel: "onwK4e9ZLuTAKqWW03F9",
  bunty: "FZkK3TvQ0pjyDmT8fzIW",
};

const isEdgeVoice = ["madhur", "swara", "neerja", "prabhat", "edgetts", "edge-tts"].some((v) =>
  requestedVoice.toLowerCase().includes(v)
);

const isSarvamVoice = ["sarvam", "rohan", "shubh", "bulbul", "rahul", "aditya", "kabir"].some((v) =>
  requestedVoice.toLowerCase().includes(v)
);

const GEMINI_SPEAKERS = ["kore", "puck", "charon", "fenrir", "aoede", "orus", "leda", "zephyr"];
const isGeminiVoice =
  !isEdgeVoice &&
  !isSarvamVoice &&
  !isOpenAIVoice &&
  ((/^(en-in|hi-in)-/i.test(requestedVoice) && !requestedVoice.toLowerCase().includes("neural")) ||
    ["gemini", "commercial", "podcaster", "advisor", "voice_"].some((v) =>
      requestedVoice.toLowerCase().includes(v)
    ) ||
    GEMINI_SPEAKERS.includes(requestedVoice.toLowerCase()));

const resolvedGeminiVoice =
  requestedVoice.toLowerCase() === "gemini" ? "en-in-commercial-1" : requestedVoice;

function extractGeminiAudioB64(data) {
  if (data?.output_audio?.data) return data.output_audio.data;
  if (Array.isArray(data?.steps)) {
    for (const st of data.steps) {
      if (st?.type === "model_output" && Array.isArray(st?.content)) {
        for (const c of st.content) {
          if (c?.type === "audio" && c?.data) return c.data;
        }
      }
    }
  }
  return null;
}

function extractGeminiText(data) {
  if (typeof data?.output_text === "string" && data.output_text.trim()) return data.output_text.trim();
  if (Array.isArray(data?.steps)) {
    for (const st of data.steps) {
      if (st?.type === "model_output" && Array.isArray(st?.content)) {
        const texts = st.content.filter((c) => c?.type === "text" && c?.text).map((c) => c.text);
        if (texts.length > 0) return texts.join("\n").trim();
      }
    }
  }
  return "";
}

async function callGeminiInteractions(payload) {
  const timeoutMs =
    payload?.model?.includes("tts") || payload?.model?.includes("transcribe") ? 90000 : 25000;
  const res = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
    method: "POST",
    headers: {
      "x-goog-api-key": process.env.GEMINI_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(`Gemini HTTP ${res.status}: ${JSON.stringify(json).slice(0, 300)}`);
  }
  return json;
}

const GEMINI_TEXT_MODELS = ["gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.8-flash"];

async function callGeminiWithModelFallback(payloadWithoutModel, models = GEMINI_TEXT_MODELS) {
  let lastErr = null;
  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        return await callGeminiInteractions({ ...payloadWithoutModel, model });
      } catch (err) {
        lastErr = err;
        const transient = /HTTP (429|500|502|503|504)/.test(err.message);
        if (!transient) break;
        if (attempt === 0) await new Promise((r) => setTimeout(r, 900));
      }
    }
  }
  throw lastErr || new Error("All Gemini text fallback models failed");
}

async function synthesizeGeminiTts(beats, voiceId, outWav) {
  let data = null;
  let lastErr = null;
  for (const model of ["gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts"]) {
    try {
      data = await callGeminiInteractions({
        model,
        input: [
          {
            type: "user_input",
            content: beats.map((b) => ({
              type: "text",
              text: b.text,
              annotations: [{ type: "speech_metadata", style: b.style }],
            })),
          },
        ],
        response_format: { type: "audio", mime_type: "audio/wav", sample_rate: 24000 },
        generation_config: { speech_config: [{ voice: voiceId }] },
      });
      break;
    } catch (err) {
      lastErr = err;
      if (!/HTTP (429|500|502|503|504)|aborted due to timeout/i.test(err.message)) throw err;
      console.warn(`  ⚠️ ${model} unavailable (${err.message.slice(0, 120)}), trying fallback TTS model...`);
    }
  }
  if (!data) throw lastErr || new Error("Gemini TTS synthesis failed");
  const b64 = extractGeminiAudioB64(data);
  if (!b64) throw new Error("Gemini TTS response missing audio payload");
  fs.writeFileSync(outWav, Buffer.from(b64, "base64"));
}

async function prepareGeminiDeliveryBeats(rawScript) {
  const fallbackBeats = splitVoiceoverIntoSegments(rawScript).map((seg, idx, arr) => ({
    text: seg,
    style:
      idx === 0
        ? "energetic, urgent, punchy YouTube Shorts hook pacing, sharp upward inflection"
        : idx === arr.length - 1
          ? "upbeat, friendly, energetic call to action with clear sign-off"
          : "crisp, confident, authoritative fintech creator tone, brisk pace",
  }));

  try {
    const prompt = `You are a viral Indian Hinglish FinTech voice director preparing a script for Gemini 3.8 Flash TTS (voice: en-in-commercial-1).
Convert this exact Roman Hinglish voiceover script into 5-8 crisp delivery beats for speech synthesis.

STRICT RULES:
1. Convert conversational Hindi grammar/verbs/connectors into natural Devanagari script (e.g. "एक ही", "करने पर भी", "क्यों नहीं मिलता", "क्योंकि", "सिर्फ", "अलग अलग", "कर देते हैं") so Hindi intonation is 100% native.
2. Keep ALL English words, finance/tech acronyms, numbers, and brand/channel handles in Latin script (e.g. "PAN card", "IPO allotment", "SEBI lottery rule", "Demat accounts", "HNI", "Comment", "YES", "NO", "follow", "techwith genz").
3. Keep words 1:1 FAITHFUL in the exact same order. NEVER add extra filler words, NEVER drop words, NEVER summarize, NEVER insert "@" or ".". Always preserve "techwith genz" phonetically if present.
4. Use ALL-CAPS selectively on 1-2 high-impact emphasis words per beat (e.g. "PANDRAH", "IPO ALLOTMENT", "UNIQUE PAN", "EK", "DAS", "NAHI", "BADA", "MULTIPLY", "YES", "NO").
5. Insert "<short pause>" at most 2-3 times across the whole script right before a big pivot/question or CTA option. Do NOT use any other angle-bracket tags.
6. Give each beat a concise speech_metadata style string describing natural human vocal delivery: conversational Indian creator talking to a friend, warm and expressive, natural breath and emphasis shifts (hook curious/urgent -> storytelling conversational -> twist surprised/serious -> verdict clear -> CTA friendly). Avoid robotic newsreader monotony.

INPUT SCRIPT:
"""${rawScript}"""`;

    const res = await callGeminiWithModelFallback({
      input: prompt,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            beats: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  text: { type: "string" },
                  style: { type: "string" },
                },
                required: ["text", "style"],
              },
            },
          },
          required: ["beats"],
        },
      },
    });

    const parsed = JSON.parse(extractGeminiText(res) || "{}");
    const beats = Array.isArray(parsed.beats)
      ? parsed.beats.filter((b) => b?.text?.trim() && b?.style?.trim())
      : [];
    const origCount = rawScript.split(/\s+/).filter(Boolean).length;
    const outCount = beats
      .map((b) => b.text.replace(/<[^>]+>/g, " "))
      .join(" ")
      .split(/\s+/)
      .filter(Boolean).length;

    if (beats.length >= 2 && outCount >= origCount * 0.78 && outCount <= origCount * 1.25) {
      return beats;
    }
    console.warn(`⚠️ Gemini delivery beat check drifted (words ${origCount} -> ${outCount}), using safe segmenter.`);
  } catch (err) {
    console.warn(`⚠️ Gemini delivery pre-pass skipped: ${err.message}`);
  }
  return fallbackBeats;
}

function tightenSilenceGaps(inWav, outWav) {
  const silLog = execSync(
    `ffmpeg -y -i "${inWav}" -af "silencedetect=noise=-38dB:d=0.35" -f null - 2>&1`
  ).toString();
  const dur = parseFloat(
    execSync(`ffprobe -i "${inWav}" -show_entries format=duration -v quiet -of csv="p=0"`).toString().trim()
  );

  const silences = [];
  let curStart = null;
  for (const line of silLog.split("\n")) {
    const ms = line.match(/silence_start:\s*([\d.]+)/);
    const me = line.match(/silence_end:\s*([\d.]+)/);
    if (ms) curStart = parseFloat(ms[1]);
    if (me && curStart !== null) {
      const end = parseFloat(me[1]);
      if (end - curStart > 0.36 && curStart > 0.05 && end < dur - 0.05) {
        silences.push({ start: curStart, end });
      }
      curStart = null;
    }
  }
  console.log(`  ✂️ Silence tightener: clamping ${silences.length} pause(s) >0.36s down to ~0.16s`);
  if (silences.length === 0) {
    fs.copyFileSync(inWav, outWav);
    return;
  }

  const keepSegs = [];
  let pos = 0;
  for (const s of silences) {
    const cutStart = s.start + 0.08;
    const cutEnd = s.end - 0.08;
    if (cutEnd > cutStart) {
      keepSegs.push([pos, cutStart]);
      pos = cutEnd;
    }
  }
  keepSegs.push([pos, dur]);

  const filterParts = keepSegs.map(
    ([a, b], idx) => `[0:a]atrim=start=${a.toFixed(3)}:end=${b.toFixed(3)},asetpts=PTS-STARTPTS[s${idx}]`
  );
  const concatIn = keepSegs.map((_, idx) => `[s${idx}]`).join("");
  const fc = `${filterParts.join(";")};${concatIn}concat=n=${keepSegs.length}:v=0:a=1[out]`;
  execSync(`ffmpeg -y -i "${inWav}" -filter_complex "${fc}" -map "[out]" "${outWav}" 2>/dev/null`);
}

function masterBroadcastClean14(inAudio, outMp3) {
  const preWav = path.join(tempDir, `master_pre_${Date.now()}.wav`);
  // Musical EQ: sub-80Hz rumble cut, +1.8dB@160Hz chest warmth, +1.5dB@3.2kHz articulation, -3.0dB@6.5kHz soft de-ess
  const eqAf = [
    "highpass=f=80",
    "equalizer=f=160:width_type=o:width=1.4:g=1.8",
    "equalizer=f=3200:width_type=o:width=1.4:g=1.5",
    "equalizer=f=6500:width_type=o:width=0.9:g=-3.0",
    "compand=attacks=0.02:decays=0.22:points=-80/-80|-45/-30|-20/-15|0/-10:soft-knee=6",
  ].join(",");

  execSync(`ffmpeg -y -i "${inAudio}" -af "${eqAf}" "${preWav}" 2>/dev/null`);
  const logOut = execSync(
    `ffmpeg -y -i "${preWav}" -af "loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json" -f null - 2>&1`
  ).toString();
  const match = logOut.match(/\{[\s\S]*"input_i"[\s\S]*?\}/);
  if (match) {
    const s = JSON.parse(match[0]);
    const ln2 = `loudnorm=I=-14:TP=-1.0:LRA=11:measured_i=${s.input_i}:measured_tp=${s.input_tp}:measured_lra=${s.input_lra}:measured_thresh=${s.input_thresh}:offset=${s.target_offset}:linear=true`;
    execSync(`ffmpeg -y -i "${preWav}" -af "${ln2}" -ar 44100 -b:a 192k "${outMp3}" 2>/dev/null`);
  } else {
    execSync(`ffmpeg -y -i "${preWav}" -af "loudnorm=I=-14:TP=-1.0:LRA=11" -ar 44100 -b:a 192k "${outMp3}" 2>/dev/null`);
  }
  if (fs.existsSync(preWav)) fs.unlinkSync(preWav);
}

function parseOffsetSec(offsetStr) {
  if (typeof offsetStr === "number") return offsetStr;
  const m = String(offsetStr || "0").match(/([\d.]+)/);
  return m ? parseFloat(m[1]) : 0;
}

function buildLinearFallbackWords(tokens, totalDur) {
  const weights = tokens.map((w) => Math.max(2, w.replace(/[^\w]/g, "").length));
  const totalW = weights.reduce((a, b) => a + b, 0) || 1;
  let cur = 0;
  return tokens.map((word, idx) => {
    const dur = (weights[idx] / totalW) * totalDur;
    const item = {
      word,
      startSec: parseFloat(cur.toFixed(2)),
      endSec: parseFloat(Math.min(totalDur, cur + dur).toFixed(2)),
    };
    cur += dur;
    return item;
  });
}

async function alignWordsWithGeminiTranscribe(mp3Path, origTokens, totalDur) {
  const audioB64 = fs.readFileSync(mp3Path).toString("base64");
  const sttRes = await callGeminiInteractions({
    model: "gemini-3.5-transcribe",
    input: [{ type: "audio", data: audioB64, mime_type: "audio/mp3" }],
    generation_config: {
      transcription_config: {
        language_codes: ["hi-IN", "en-IN"],
        mode: { type: "verbatim", timestamp_granularities: ["word"] },
      },
    },
  });

  const sttContent = sttRes?.steps?.find((s) => s.type === "model_output")?.content?.[0];
  const rawAsr = (sttContent?.annotations || [])
    .filter((a) => a.type === "word_info" && a.text)
    .map((a, idx) => ({
      idx,
      text: a.text.trim(),
      startSec: Math.max(0, Math.min(totalDur, parseOffsetSec(a.start_offset))),
      endSec: Math.max(0, Math.min(totalDur, parseOffsetSec(a.end_offset))),
    }));

  if (rawAsr.length < 3) {
    throw new Error(`Gemini 3.5 Transcribe returned too few words (${rawAsr.length})`);
  }
  console.log(`  🎯 Gemini 3.5 Transcribe captured ${rawAsr.length} acoustic word timestamps.`);

  // Map every Roman script token [0..N-1] onto ASR acoustic index range [asrStart, asrEnd]
  const mapPrompt = `Align EVERY target token in ORIG_TOKENS (indices 0..${origTokens.length - 1}) monotonically onto ASR_WORDS (indices 0..${rawAsr.length - 1}).
Rules:
- Hindi-English phonetic/translation equivalents match (e.g. "pandrah"<->"15", "das"<->"10", "techwith"<->"टेक", "genz"<->"जेनजी", "ek"+"ek"<->"एक-एक", "alag"+"alag"<->"अलग-अलग").
- Every origIdx from 0 to ${origTokens.length - 1} MUST appear ONCE in strictly ascending order.
- asrStart and asrEnd are valid integer indices in 0..${rawAsr.length - 1} with asrStart <= asrEnd.
- Multiple consecutive origIdx may share one hyphenated ASR token (e.g. "alag" and "alag" both -> ASR index of "अलग-अलग").

ORIG_TOKENS: ${JSON.stringify(origTokens.map((w, i) => ({ origIdx: i, word: w })))}
ASR_WORDS: ${JSON.stringify(rawAsr.map((a) => ({ idx: a.idx, text: a.text })))}`;

  let alignRes;
  try {
    alignRes = await callGeminiWithModelFallback({
      input: mapPrompt,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            mappings: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  origIdx: { type: "integer" },
                  asrStart: { type: "integer" },
                  asrEnd: { type: "integer" },
                },
                required: ["origIdx", "asrStart", "asrEnd"],
              },
            },
          },
          required: ["mappings"],
        },
      },
    });
  } catch (mapErr) {
    if (rawAsr.length === origTokens.length) {
      console.warn(`  ℹ️ Mapper fallback (${mapErr.message}), using 1:1 ASR timestamps (${rawAsr.length} words).`);
      return origTokens.map((word, i) => ({
        word,
        startSec: parseFloat(rawAsr[i].startSec.toFixed(2)),
        endSec: parseFloat(Math.max(rawAsr[i].startSec + 0.04, rawAsr[i].endSec).toFixed(2)),
      }));
    }
    throw mapErr;
  }

  const parsedMap = JSON.parse(extractGeminiText(alignRes) || "{}");
  const rawMappings = new Map();
  for (const m of parsedMap.mappings || []) {
    if (
      Number.isInteger(m.origIdx) &&
      m.origIdx >= 0 &&
      m.origIdx < origTokens.length &&
      Number.isInteger(m.asrStart) &&
      Number.isInteger(m.asrEnd)
    ) {
      const sIdx = Math.max(0, Math.min(rawAsr.length - 1, m.asrStart));
      const eIdx = Math.max(sIdx, Math.min(rawAsr.length - 1, m.asrEnd));
      rawMappings.set(m.origIdx, { sIdx, eIdx });
    }
  }

  // Group origIdx sharing the exact same single ASR token so we split that token's window evenly
  const asrSpanOwners = new Map();
  for (let i = 0; i < origTokens.length; i++) {
    const m = rawMappings.get(i);
    if (m && m.sIdx === m.eIdx) {
      if (!asrSpanOwners.has(m.sIdx)) asrSpanOwners.set(m.sIdx, []);
      asrSpanOwners.get(m.sIdx).push(i);
    }
  }

  // Extract raw windows, keeping only strictly monotonic anchors and smoothly interpolating any gaps
  const candidate = new Array(origTokens.length).fill(null);
  let lastStart = -1;
  for (let i = 0; i < origTokens.length; i++) {
    const m = rawMappings.get(i);
    if (!m) continue;
    let sSec = rawAsr[m.sIdx].startSec;
    let eSec = Math.max(sSec + 0.05, rawAsr[m.eIdx].endSec);
    if (m.sIdx === m.eIdx && (asrSpanOwners.get(m.sIdx)?.length || 1) > 1) {
      const owners = asrSpanOwners.get(m.sIdx);
      const weights = owners.map((oi) => Math.max(2, origTokens[oi].replace(/[^\w]/g, "").length));
      const sumW = weights.reduce((a, b) => a + b, 0) || 1;
      const posInOwners = owners.indexOf(i);
      const beforeW = weights.slice(0, posInOwners).reduce((a, b) => a + b, 0);
      const spanDur = eSec - sSec;
      const wStart = sSec + (beforeW / sumW) * spanDur;
      const wEnd = sSec + ((beforeW + weights[posInOwners]) / sumW) * spanDur;
      sSec = wStart;
      eSec = Math.max(wStart + 0.04, wEnd);
    }
    if (sSec >= lastStart - 0.01) {
      sSec = Math.max(lastStart, sSec);
      candidate[i] = { startSec: sSec, endSec: Math.max(sSec + 0.04, Math.min(totalDur, eSec)) };
      lastStart = sSec;
    }
  }

  // Interpolate any unmapped or non-monotonic slots between left & right valid anchors
  const result = new Array(origTokens.length);
  let idx = 0;
  while (idx < origTokens.length) {
    if (candidate[idx]) {
      result[idx] = {
        word: origTokens[idx],
        startSec: parseFloat(candidate[idx].startSec.toFixed(2)),
        endSec: parseFloat(candidate[idx].endSec.toFixed(2)),
      };
      idx++;
      continue;
    }
    let nextValid = idx + 1;
    while (nextValid < origTokens.length && !candidate[nextValid]) nextValid++;
    const winStart = idx > 0 ? result[idx - 1].endSec : 0;
    const winEnd = nextValid < origTokens.length ? candidate[nextValid].startSec : totalDur;
    const span = Math.max(0.05 * (nextValid - idx), winEnd - winStart);
    const segTokens = origTokens.slice(idx, nextValid);
    const weights = segTokens.map((w) => Math.max(2, w.replace(/[^\w]/g, "").length));
    const sumW = weights.reduce((a, b) => a + b, 0) || 1;
    let cur = winStart;
    for (let k = 0; k < segTokens.length; k++) {
      const d = (weights[k] / sumW) * span;
      result[idx + k] = {
        word: segTokens[k],
        startSec: parseFloat(cur.toFixed(2)),
        endSec: parseFloat(Math.min(totalDur, cur + d).toFixed(2)),
      };
      cur += d;
    }
    idx = nextValid;
  }

  return result;
}

function normalizeHinglishPhonetics(text) {
  return (text || "")
    .replace(/[*_#`]/g, "")
    .replace(/\b(\d+)\s*[xX]\b/g, "$1 guna")
    .replace(/\bP[\/\-]E\b/gi, "P-E ratio")
    .replace(/\bQIB\b/g, "Q-I-B")
    .replace(/\bNII\b/g, "N-I-I")
    .replace(/₹\s*([\d,]+(?:\.\d+)?)\s*[lL](?:akh)?\b/gi, "$1 lakh rupaye")
    .replace(/₹\s*([\d,]+(?:\.\d+)?)\s*[kK]\b/g, "$1 hazaar rupaye")
    .replace(/₹\s*([\d,]+(?:\.\d+)?)\s*[cC][rR](?:ore)?\b/gi, "$1 crore rupaye")
    .replace(/₹\s*([\d,]+)\b/g, "$1 rupaye")
    .replace(/₹\s*(\d+)\.(\d+)/g, "$1 rupaye $2 paise")
    .replace(/₹\s*/g, "rupaye ")
    .replace(/(\d+(?:\.\d+)?)\s*[lL](?:akh)?\b/gi, "$1 lakh")
    .replace(/(\d+(?:\.\d+)?)\s*[kK]\b/g, "$1 hazaar")
    .replace(/%/g, " percent")
    .replace(/\s+/g, " ")
    .trim();
}

console.log(
  `🎙️ Active Voice: "${requestedVoice}"${isGeminiVoice ? ` (Gemini 3.8 TTS: ${resolvedGeminiVoice})` : ""} | Pace: ${speedMultiplier}x (${rateWpm} WPM)`
);

const combinedMp3 = path.join(tempDir, "voice_combined.mp3");
let totalDuration = 0;
let geminiContinuousDone = false;

if (usesContinuousVoiceover && isGeminiVoice && process.env.GEMINI_API_KEY) {
  try {
    console.log(`🚀 Running Pro Continuous Gemini 3.8 TTS Pipeline (${resolvedGeminiVoice})...`);
    const cleanScript = normalizeHinglishPhonetics(rawVoiceoverText);
    const origTokens = cleanScript.split(/\s+/).filter(Boolean);
    const deliveryBeats = await prepareGeminiDeliveryBeats(cleanScript);
    console.log(`  🎬 Script Delivery Engineering: ${deliveryBeats.length} expressive beat(s)`);

    const rawWav = path.join(tempDir, "gemini_continuous_raw.wav");
    const tightWav = path.join(tempDir, "gemini_continuous_tight.wav");
    await synthesizeGeminiTts(deliveryBeats, resolvedGeminiVoice, rawWav);
    tightenSilenceGaps(rawWav, tightWav);
    masterBroadcastClean14(tightWav, combinedMp3);

    totalDuration = parseFloat(
      parseFloat(
        execSync(`ffprobe -i "${combinedMp3}" -show_entries format=duration -v quiet -of csv="p=0"`)
          .toString()
          .trim()
      ).toFixed(2)
    );
    console.log(`  🎛️ Mastered (-14 LUFS + Musical EQ + De-Esser): ${totalDuration}s`);

    try {
      const aligned = await alignWordsWithGeminiTranscribe(combinedMp3, origTokens, totalDuration);
      wordsList.push(...aligned);
      console.log(`  ✅ Audio-locked Roman Hinglish word alignment: ${wordsList.length}/${origTokens.length} words!`);
    } catch (alignErr) {
      console.warn(`  ⚠️ Gemini word aligner fallback (${alignErr.message}), using weighted distribution.`);
      wordsList.push(...buildLinearFallbackWords(origTokens, totalDuration));
    }

    geminiContinuousDone = true;
  } catch (geminiErr) {
    console.warn(`⚠️ Gemini Continuous TTS failed (${geminiErr.message}), falling back to legacy pipeline.`);
  }
}

if (!geminiContinuousDone) {
  let currentCursorSec = 0.0;

  for (let i = 0; i < ttsSegments.length; i++) {
    const scene = ttsSegments[i];
    const rawAiff = path.join(tempDir, `scene_${i}.aiff`);
    const sceneMp3 = path.join(tempDir, `scene_${i}.mp3`);

    // Clean voice text (strip markdown and reject placeholder "Scene 1")
    let voiceText = (scene.voice || scene.voiceover || scene.text || "").trim();
    if (!voiceText || /^scene\s*\d+$/i.test(voiceText)) {
      voiceText = `${scene.headline || ""}. ${scene.subtitle || scene.label || scene.cardText || ""}`.trim();
    }
    // Indian Hinglish Phonetic Normalization for ultra-natural voice cadence
    const cleanVoiceText = normalizeHinglishPhonetics(voiceText || `Highlight ${i + 1}`);

    // 1. Synthesize audio: Gemini 3.8 TTS -> Sarvam Indian AI -> ElevenLabs -> EdgeTTS
    let synthesized = false;

    // Option G: Gemini 3.8 Flash TTS (per-scene fallback or legacy scene mode)
    if (!synthesized && isGeminiVoice && process.env.GEMINI_API_KEY) {
      try {
        const gWav = path.join(tempDir, `gemini_${i}.wav`);
        const gTight = path.join(tempDir, `gemini_${i}_tight.wav`);
        const styleCue =
          i === 0
            ? "energetic, punchy YouTube Shorts hook pacing"
            : i === ttsSegments.length - 1
              ? "upbeat, friendly call to action"
              : "crisp, confident fintech creator tone";
        await synthesizeGeminiTts([{ text: cleanVoiceText, style: styleCue }], resolvedGeminiVoice, gWav);
        tightenSilenceGaps(gWav, gTight);
        masterBroadcastClean14(gTight, sceneMp3);
        synthesized = true;
      } catch (gErr) {
        console.warn(`⚠️ Gemini TTS attempt (scene ${i + 1}): ${gErr.message}`);
      }
    }

    // Option S: Sarvam AI (Bulbul V3 - Native Indian Hinglish, Rohan Studio Mic)
    if (!synthesized && (isSarvamVoice || requestedVoice.toLowerCase() === "sarvam") && process.env.SARVAM_API_KEY) {
      try {
        const speakerName = requestedVoice.toLowerCase() === "sarvam" ? "rohan" : requestedVoice.toLowerCase();
        const resp = await fetch("https://api.sarvam.ai/text-to-speech", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "api-subscription-key": process.env.SARVAM_API_KEY,
          },
          body: JSON.stringify({
            text: cleanVoiceText,
            target_language_code: "hi-IN",
            model: "bulbul:v3",
            speaker: speakerName,
            pace: speedMultiplier,
            speech_sample_rate: 24000,
            enable_preprocessing: true,
          }),
        });
        if (resp.ok) {
          const json = await resp.json();
          if (json.audios && json.audios[0]) {
            const rawWav = path.join(tempDir, `sarvam_${i}.wav`);
            fs.writeFileSync(rawWav, Buffer.from(json.audios[0], "base64"));
            // Shure SM7B Studio Podcast Mic + Neve Tube EQ & Compression Chain
            const studioChain = "highpass=f=75,equalizer=f=120:width_type=o:width=1.8:g=4.0,equalizer=f=3600:width_type=o:width=1.4:g=4.2,equalizer=f=10500:width_type=o:width=2.0:g=2.8,acompressor=threshold=-15dB:ratio=4.0:attack=4:release=45,loudnorm=I=-13.8:LRA=5.5:tp=-1.2";
            execSync(
              `ffmpeg -y -i "${rawWav}" -af "${studioChain}" -b:a 192k "${sceneMp3}" 2>/dev/null`
            );
            synthesized = true;
          }
        } else {
          const errText = await resp.text();
          console.warn(`⚠️ Sarvam AI API (${resp.status}): ${errText.slice(0, 150)}`);
        }
      } catch (sarvamErr) {
        console.warn("Sarvam AI TTS attempt:", sarvamErr.message);
      }
    }

    // Option A: ElevenLabs if API key configured (and not explicitly requesting EdgeTTS, Sarvam, Gemini, or OpenAI)
    if (!synthesized && !isEdgeVoice && !isSarvamVoice && !isGeminiVoice && !isOpenAIVoice && process.env.ELEVENLABS_API_KEY) {
    try {
      const voiceId =
        ELEVENLABS_VOICES[requestedVoice.toLowerCase()] ||
        (requestedVoice.length > 15 ? requestedVoice : null) ||
        process.env.ELEVENLABS_VOICE_ID ||
        "FZkK3TvQ0pjyDmT8fzIW"; // Bunty - Punchy, Crisp and Reel King default
      const resp = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: "POST",
        headers: {
          "xi-api-key": process.env.ELEVENLABS_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: cleanVoiceText,
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.35,
            similarity_boost: 0.8,
            style: 0.65,
          },
        }),
      });
      if (resp.ok) {
        const buf = Buffer.from(await resp.arrayBuffer());
        const rawEl = path.join(tempDir, `el_${i}.mp3`);
        fs.writeFileSync(rawEl, buf);
        const studioChain = "highpass=f=75,equalizer=f=120:width_type=o:width=1.8:g=3.0,equalizer=f=3600:width_type=o:width=1.4:g=3.5,equalizer=f=10500:width_type=o:width=2.0:g=2.0,acompressor=threshold=-15dB:ratio=3.5:attack=5:release=50,loudnorm=I=-14:LRA=6:tp=-1.2";
        try {
          execSync(`ffmpeg -y -i "${rawEl}" -af "${studioChain}" -b:a 192k "${sceneMp3}" 2>/dev/null`);
        } catch {
          fs.writeFileSync(sceneMp3, buf);
        }
        synthesized = true;
        console.log(`    ✅ Synthesized via ElevenLabs (${requestedVoice})`);
      } else {
        const errText = await resp.text();
        console.warn(`⚠️ ElevenLabs TTS (${resp.status}): ${errText.slice(0, 150)}`);
      }
    } catch (e) {
      console.warn("ElevenLabs TTS attempt:", e.message);
    }
  }

  // Option B: OpenAI TTS if requested
  if (!synthesized && isOpenAIVoice && process.env.OPENAI_API_KEY) {
    try {
      const resp = await fetch("https://api.openai.com/v1/audio/speech", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "tts-1",
          voice: requestedVoice.toLowerCase(),
          input: cleanVoiceText,
          speed: speedMultiplier,
        }),
      });
      if (resp.ok) {
        const buf = Buffer.from(await resp.arrayBuffer());
        const rawEl = path.join(tempDir, `el_${i}.mp3`);
        fs.writeFileSync(rawEl, buf);
        const studioChain = "highpass=f=75,equalizer=f=120:width_type=o:width=1.8:g=3.0,equalizer=f=3600:width_type=o:width=1.4:g=3.5,equalizer=f=10500:width_type=o:width=2.0:g=2.0,acompressor=threshold=-15dB:ratio=3.5:attack=5:release=50,loudnorm=I=-14:LRA=6:tp=-1.2";
        try {
          execSync(`ffmpeg -y -i "${rawEl}" -af "${studioChain}" -b:a 192k "${sceneMp3}" 2>/dev/null`);
        } catch {
          fs.writeFileSync(sceneMp3, buf);
        }
        synthesized = true;
        console.log(`    ✅ Synthesized via ElevenLabs (${requestedVoice})`);
      } else {
        const errText = await resp.text();
        console.warn(`⚠️ ElevenLabs TTS (${resp.status}): ${errText.slice(0, 150)}`);
      }
    } catch {}
  }

  // Option C: macOS Native Rishi Voice (Exact match for beat-broker-crashes-jio-ipo)
  if (!synthesized && requestedVoice.toLowerCase() === "rishi") {
    try {
      execSync(`say -v "Rishi" -r ${rateWpm} "${cleanVoiceText.replace(/"/g, '\\"')}" -o "${rawAiff}"`);
      execSync(`ffmpeg -y -i "${rawAiff}" -codec:a libmp3lame -b:a 192k "${sceneMp3}" 2>/dev/null`);
      synthesized = true;
    } catch (rishiErr) {
      console.warn("macOS Rishi voice fallback warning:", rishiErr.message);
    }
  }

  // Option D: Microsoft Neural EdgeTTS (for Madhur/Swara if specifically requested)
  if (!synthesized && requestedVoice.toLowerCase() !== "rishi") {
    try {
      const { MsEdgeTTS, OUTPUT_FORMAT } = await import("msedge-tts");
      const tts = new MsEdgeTTS();
      
      // Auto-pick voice based on language/gender
      let edgeVoice = "hi-IN-MadhurNeural";
      const vLower = requestedVoice.toLowerCase();
      if (vLower.includes("swara") || vLower.includes("female") || vLower.includes("neerja")) {
        edgeVoice = "hi-IN-SwaraNeural";
      } else if (vLower.includes("prabhat") || vLower.includes("english")) {
        edgeVoice = "en-IN-PrabhatNeural";
      }

      await tts.setMetadata(edgeVoice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      
      // Fast-paced viral reel cadence (+20% rate, +6% pitch)
      const ratePercent = Math.round(18 * speedMultiplier);
      const ssml = `
        <speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="hi-IN">
          <voice name="${edgeVoice}">
            <prosody rate="+${ratePercent}%" pitch="+6%">
              ${cleanVoiceText.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}
            </prosody>
          </voice>
        </speak>
      `;

      const sceneDir = path.join(tempDir, `edge_scene_${i}`);
      fs.mkdirSync(sceneDir, { recursive: true });
      await tts.rawToFile(sceneDir, ssml);
      
      const rawEdgeAudio = path.join(sceneDir, "audio.mp3");
      if (fs.existsSync(rawEdgeAudio) && fs.statSync(rawEdgeAudio).size > 1000) {
        // Broadcast Studio EQ & Vocal Compression via FFmpeg
        execSync(
          `ffmpeg -y -i "${rawEdgeAudio}" -af "equalizer=f=120:width_type=o:width=2:g=4,equalizer=f=3200:width_type=o:width=1.5:g=3,acompressor=threshold=-16dB:ratio=4:attack=5:release=50,loudnorm=I=-14:LRA=7:tp=-1.5" -b:a 192k "${sceneMp3}" 2>/dev/null`
        );
        synthesized = true;
      }
    } catch (edgeErr) {
      console.warn(`⚠️ EdgeTTS warning for scene ${i + 1}: ${edgeErr.message}. Falling back to system say.`);
    }
  }

  // Fallback: macOS say command if everything else fails
  if (!synthesized) {
    const voiceName = isOpenAIVoice ? "Rishi" : requestedVoice;
    try {
      execSync(`say -v "${voiceName}" -r ${rateWpm} "${cleanVoiceText.replace(/"/g, '\\"')}" -o "${rawAiff}"`);
      execSync(`ffmpeg -y -i "${rawAiff}" -codec:a libmp3lame -b:a 192k "${sceneMp3}" 2>/dev/null`);
    } catch (err) {
      try {
        execSync(`say -r ${rateWpm} "${cleanVoiceText.replace(/"/g, '\\"')}" -o "${rawAiff}"`);
        execSync(`ffmpeg -y -i "${rawAiff}" -codec:a libmp3lame -b:a 192k "${sceneMp3}" 2>/dev/null`);
      } catch (fallbackErr) {
        console.error(`❌ Error synthesizing scene ${i + 1}:`, fallbackErr.message);
        process.exit(1);
      }
    }
  }

  // 2. Measure actual speech duration using ffprobe
  let speechDur = 3.0;
  try {
    const probeOut = execSync(
      `ffprobe -i "${sceneMp3}" -show_entries format=duration -v quiet -of csv="p=0"`
    )
      .toString()
      .trim();
    speechDur = parseFloat(probeOut) || 3.0;
  } catch (probeErr) {
    console.warn(`⚠️ Warning: ffprobe failed for scene ${i + 1}, using estimate`);
  }

  // 3. SAHI ORDER: Dynamic Scene Timings derived from speech duration!
  const startSec = parseFloat(currentCursorSec.toFixed(2));
  // Breathing pause between scenes (0.35s standard, 0.22s for continuous voiceover sentences, 0.4s/0.6s on final)
  const pause =
    i === ttsSegments.length - 1
      ? usesContinuousVoiceover ? 0.15 : 0.6
      : usesContinuousVoiceover ? 0.22 : 0.35;
  const sceneDuration = parseFloat((speechDur + pause).toFixed(2));
  const endSec = parseFloat((startSec + sceneDuration).toFixed(2));

  // Update scene timing only when per-scene voices map 1:1
  if (!usesContinuousVoiceover) {
    scene.startSec = startSec;
    scene.endSec = endSec;
  }
  currentCursorSec = endSec;

  console.log(`  Scene #${i + 1} [${scene.type}]: "${cleanVoiceText.slice(0, 36)}..."`);
  console.log(`    ➜ Voice Duration: ${speechDur.toFixed(2)}s | Scene Window: ${startSec}s ➜ ${endSec}s`);

  // 4. Compute Word-by-Word Timestamps locked to speech (length-weighted per word for natural Hinglish cadence)
  const words = cleanVoiceText.split(/\s+/).filter(Boolean);
  const weights = words.map((w) => Math.max(2, w.replace(/[^\w]/g, "").length));
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
  let wCursor = startSec;

  words.forEach((w, wIdx) => {
    const wDur = (weights[wIdx] / totalWeight) * speechDur;
    const wStart = parseFloat(wCursor.toFixed(2));
    const wEnd = parseFloat((wCursor + wDur).toFixed(2));
    wCursor += wDur;
    wordsList.push({
      word: w,
      startSec: wStart,
      endSec: wEnd,
    });
  });

  sceneAudioFiles.push({
    file: sceneMp3,
    startSec,
    duration: speechDur,
  });
}

// 5. Enhance timestamps with local Apple Silicon Whisper.cpp if available
const whisperBin = "/opt/homebrew/bin/whisper-cli";
const whisperModel = path.join(process.env.HOME || "", ".whisper", "ggml-base.bin");

  // 6. Combine scene audio tracks into master voice.mp3 using ffmpeg adelay
  totalDuration = parseFloat(currentCursorSec.toFixed(2));

  const filterInputs = [];
  const filterComplex = [];

  sceneAudioFiles.forEach((item, idx) => {
    filterInputs.push(`-i "${item.file}"`);
    const delayMs = Math.round(item.startSec * 1000);
    filterComplex.push(`[${idx}:a]adelay=${delayMs}|${delayMs}[a${idx}]`);
  });

  const mixInputs = sceneAudioFiles.map((_, idx) => `[a${idx}]`).join("");
  // Shure SM7B Studio Master vocal chain (-13.8 LUFS standard, Neve warmth, dynamic leveling)
  const masterMasteringChain = "highpass=f=75,equalizer=f=120:width_type=o:width=1.8:g=3.0,equalizer=f=3600:width_type=o:width=1.4:g=3.5,equalizer=f=10500:width_type=o:width=2.0:g=2.2,acompressor=threshold=-15dB:ratio=3.5:attack=4:release=45,loudnorm=I=-13.8:LRA=5.5:tp=-1.2";
  filterComplex.push(`${mixInputs}amix=inputs=${sceneAudioFiles.length}:dropout_transition=0,volume=1.2,${masterMasteringChain}[outa]`);

  const ffmpegCmd = `ffmpeg -y ${filterInputs.join(" ")} -filter_complex "${filterComplex.join(";")}" -map "[outa]" -t ${totalDuration} "${combinedMp3}" 2>/dev/null`;

try {
  execSync(ffmpegCmd);
} catch (err) {
  console.error("❌ FFmpeg audio mix error:", err.message);
  process.exit(1);
}

// 6b. True millisecond word timestamps using local Whisper.cpp
// Preserve Roman Hinglish script tokens if continuous Hinglish voiceover is active and Whisper outputs Devanagari
if (fs.existsSync(whisperBin) && fs.existsSync(whisperModel)) {
  try {
    const tempWav = path.join(tempDir, "whisper_temp.wav");
    execSync(`ffmpeg -y -i "${combinedMp3}" -ar 16000 -ac 1 -c:a pcm_s16le "${tempWav}" -loglevel error`);
    const whisperOut = path.join(tempDir, "whisper_words");
    execSync(`${whisperBin} -m "${whisperModel}" -f "${tempWav}" -ml 1 -sow -oj -of "${whisperOut}" -np`);
    const jsonPath = `${whisperOut}.json`;
    if (fs.existsSync(jsonPath)) {
      const wData = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));
      if (wData.transcription && wData.transcription.length > 5) {
        const wTokens = [];
        for (const seg of wData.transcription) {
          const wText = seg.text ? seg.text.trim() : "";
          if (!wText) continue;
          const parseTs = (ts) => {
            if (!ts) return 0;
            const [hms, ms] = ts.replace(",", ".").split(".");
            const [h, m, s] = hms.split(":").map(Number);
            return parseFloat((h * 3600 + m * 60 + s + (Number(ms || 0) / 1000)).toFixed(2));
          };
          wTokens.push({
            word: wText,
            startSec: parseTs(seg.timestamps.from),
            endSec: parseTs(seg.timestamps.to),
          });
        }
        const devanagariCount = wTokens.filter((w) => /[\u0900-\u097F]/.test(w.word)).length;
        const origSet = new Set(
          wordsList.map((w) => w.word.toLowerCase().replace(/[^\w]/g, "")).filter((s) => s.length >= 3)
        );
        const matchedWhisper = wTokens.filter((w) =>
          origSet.has(w.word.toLowerCase().replace(/[^\w]/g, ""))
        ).length;
        const overlapRatio = origSet.size > 0 ? matchedWhisper / origSet.size : 0;
        const missingHinglishConnectors = [...origSet].filter(
          (w) =>
            ["ruko", "ek", "par", "pehla", "doosra", "teesra", "isliye", "chandi", "sawa", "dedh"].includes(w) &&
            !wTokens.some((wt) => wt.word.toLowerCase().replace(/[^\w]/g, "") === w)
        ).length;
        if (devanagariCount > wTokens.length * 0.15 || overlapRatio < 0.72 || missingHinglishConnectors > 0 || usesContinuousVoiceover) {
          console.log(
            `⚡ Preserving exact sentence-locked Roman Hinglish word timings (${wordsList.length} words, ffprobe-synced per clause)!`
          );
        } else {
          wordsList.length = 0;
          wordsList.push(...wTokens);
          console.log(`⚡ Local Whisper.cpp: Synced ${wordsList.length} millisecond-precision words!`);
        }
      }
    }
  } catch (wErr) {
    console.warn("ℹ️ Local Whisper skipped, fallback timestamps active.");
  }
}
} // End legacy / per-scene pipeline

// 7. Update reelData meta with duration & file paths
if (!reelData.meta) reelData.meta = {};
reelData.meta.durationSec = Math.ceil(totalDuration);
reelData.meta.voiceFile = `reels/${slug}/voice.mp3`;
reelData.meta.wordsFile = `reels/${slug}/words.json`;

// 8. Save updated reel.json, voice.mp3, and words.json to both directories
const targetDirs = [
  path.join(rootDir, "public", "reels", slug),
  path.join(rootDir, "reels", slug),
];

for (const dir of targetDirs) {
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(combinedMp3, path.join(dir, "voice.mp3"));
  fs.writeFileSync(
    path.join(dir, "words.json"),
    JSON.stringify(wordsList, null, 2),
    "utf-8"
  );
  fs.writeFileSync(
    path.join(dir, "reel.json"),
    JSON.stringify(reelData, null, 2),
    "utf-8"
  );
}

// Clean temp directory
fs.rmSync(tempDir, { recursive: true, force: true });

console.log(`\n✅ Voice-First Pipeline Complete!`);
console.log(`🔊 Master Voiceover: public/reels/${slug}/voice.mp3 (${totalDuration}s)`);
console.log(`📝 Word Timestamps:  public/reels/${slug}/words.json (${wordsList.length} words timed)`);
console.log(`⏱️ Auto-synced Scenes: reels/${slug}/reel.json (Total ${Math.ceil(totalDuration)}s)\n`);
