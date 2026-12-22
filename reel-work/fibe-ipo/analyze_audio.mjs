import fs from "node:fs";
import { execSync } from "node:child_process";

const FPS = 30;
const mp3Path = "public/reels/fibe-ipo/voice.mp3";
const wordsRaw = JSON.parse(fs.readFileSync("public/reels/fibe-ipo/words.json", "utf8"));
const wordsArr = Array.isArray(wordsRaw) ? wordsRaw : wordsRaw.words || [];

const totalDuration = parseFloat(
  execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${mp3Path}"`, {
    encoding: "utf8",
  }).trim()
);

// B1. Normalize timeline.json
const timeline = wordsArr.map((w, i) => {
  const start = Number(w.start ?? w.startSec ?? 0);
  const end = Number(w.end ?? w.endSec ?? start + 0.25);
  return {
    index: i,
    word: w.word ?? w.text ?? "",
    start: Number(start.toFixed(3)),
    end: Number(end.toFixed(3)),
    startFrame: Math.round(start * FPS),
    endFrame: Math.round(end * FPS),
  };
});
fs.writeFileSync("reel-work/fibe-ipo/timeline.json", JSON.stringify(timeline, null, 2));

// B2a. Silence/pause detection
const silenceOut = execSync(
  `ffmpeg -i "${mp3Path}" -af "silencedetect=noise=-35dB:d=0.18" -f null - 2>&1 || true`,
  { encoding: "utf8" }
);
const pauses = [];
let curStart = null;
for (const line of silenceOut.split("\n")) {
  const ms = line.match(/silence_start:\s*([\d.]+)/);
  if (ms) curStart = parseFloat(ms[1]);
  const me = line.match(/silence_end:\s*([\d.]+)\s*\|\s*silence_duration:\s*([\d.]+)/);
  if (me && curStart !== null) {
    pauses.push({
      start: Number(curStart.toFixed(3)),
      end: Number(parseFloat(me[1]).toFixed(3)),
      duration: Number(parseFloat(me[2]).toFixed(3)),
    });
    curStart = null;
  }
}

// B2b. Loudness/RMS energy curve every 100ms
const astatsOut = execSync(
  `ffmpeg -i "${mp3Path}" -af "asetnsamples=4410,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level:file=-" -f null - 2>/dev/null || true`,
  { encoding: "utf8" }
);
const energyCurve = [];
let t = 0;
for (const line of astatsOut.split("\n")) {
  const m = line.match(/RMS_level=([-\d.]+)/);
  if (m) {
    const val = parseFloat(m[1]);
    energyCurve.push({ t: Number(t.toFixed(2)), rmsDb: isFinite(val) ? val : -60 });
    t += 0.1;
  }
}

const validRms = energyCurve.map((e) => e.rmsDb).filter((v) => v > -55).sort((a, b) => a - b);
const medianRmsDb = validRms.length ? validRms[Math.floor(validRms.length / 2)] : -16;
const medianLinear = Math.pow(10, medianRmsDb / 20);
const avgDur = timeline.reduce((s, w) => s + (w.end - w.start), 0) / timeline.length;

let sentenceId = 0;
const wordMap = timeline.map((w, idx) => {
  const dur = Math.max(0.04, w.end - w.start);
  const prevEnd = idx > 0 ? timeline[idx - 1].end : 0;
  const nextStart = idx < timeline.length - 1 ? timeline[idx + 1].start : totalDuration;
  const pauseBefore = Math.max(0, Number((w.start - prevEnd).toFixed(3)));
  const pauseAfter = Math.max(0, Number((nextStart - w.end).toFixed(3)));

  const slice = energyCurve.filter((e) => e.t >= w.start - 0.05 && e.t <= w.end + 0.05);
  const peakDb = slice.length ? Math.max(...slice.map((s) => s.rmsDb)) : medianRmsDb;
  const rmsAvg = slice.length
    ? slice.reduce((acc, s) => acc + s.rmsDb, 0) / slice.length
    : medianRmsDb;
  const rmsLin = Math.pow(10, peakDb / 20);
  const isEmphasis =
    rmsLin >= medianLinear * 1.25 || dur > avgDur * 1.4 || pauseBefore >= 0.2;

  const isSentenceStart = idx === 0 || /[?!.]$/.test(timeline[idx - 1].word);
  const isSentenceEnd = /[?!.]$/.test(w.word) || idx === timeline.length - 1;
  if (idx > 0 && isSentenceStart) sentenceId++;

  return {
    ...w,
    duration: Number(dur.toFixed(3)),
    rms: Number(rmsAvg.toFixed(2)),
    peakDb: Number(peakDb.toFixed(2)),
    pauseBefore,
    pauseAfter,
    isEmphasis,
    sentenceId,
    isSentenceStart,
    isSentenceEnd,
  };
});

// Speech rate per sentence
const sentenceStats = [];
const maxSid = wordMap[wordMap.length - 1].sentenceId;
for (let sid = 0; sid <= maxSid; sid++) {
  const sw = wordMap.filter((w) => w.sentenceId === sid);
  const sDur = Math.max(0.2, sw[sw.length - 1].end - sw[0].start);
  sentenceStats.push({
    sentenceId: sid,
    text: sw.map((x) => x.word).join(" "),
    start: sw[0].start,
    end: sw[sw.length - 1].end,
    words: sw.length,
    wps: Number((sw.length / sDur).toFixed(2)),
  });
}

const top10Peaks = [...wordMap]
  .sort((a, b) => b.peakDb - a.peakDb)
  .slice(0, 10)
  .map((w) => ({ index: w.index, word: w.word, start: w.start, frame: w.startFrame, peakDb: w.peakDb }));

// AHA peak: loudest/most emphatic moment in last 40% (preferring payoff window 60%-88%)
const ahaWindow = wordMap.filter((w) => w.start >= totalDuration * 0.6 && w.start <= totalDuration * 0.88);
const ahaPeak = [...ahaWindow].sort((a, b) => b.peakDb - a.peakDb)[0] || wordMap[Math.floor(wordMap.length * 0.75)];

// Cut points: sentence boundaries, pauses >= 0.2s, or emphasis words spaced 1.5-3.2s apart
const cutPoints = [{ time: 0, frame: 0, wordIndex: 0, word: wordMap[0].word, reason: "hook_start" }];
let lastCut = 0;
for (const w of wordMap) {
  const gap = w.start - lastCut;
  if (gap >= 1.55 && (w.isSentenceStart || w.pauseBefore >= 0.2 || (gap >= 2.7 && w.isEmphasis))) {
    cutPoints.push({
      time: w.start,
      frame: w.startFrame,
      wordIndex: w.index,
      word: w.word,
      reason: w.isSentenceStart ? "sentence_start" : w.pauseBefore >= 0.2 ? "pause" : "emphasis",
    });
    lastCut = w.start;
  }
}

const tailSeconds = 0.85;
const audioMap = {
  totalDuration: Number(totalDuration.toFixed(3)),
  tailSeconds,
  compositionDurationSec: Number((totalDuration + tailSeconds).toFixed(3)),
  compositionFrames: Math.round((totalDuration + tailSeconds) * FPS),
  wordCount: wordMap.length,
  wordsPerSecond: Number((wordMap.length / totalDuration).toFixed(2)),
  avgWordDurationSec: Number(avgDur.toFixed(3)),
  medianRmsDb: Number(medianRmsDb.toFixed(2)),
  pauses,
  sentenceStats,
  energyCurve,
  top10Peaks,
  ahaPeak: {
    index: ahaPeak.index,
    word: ahaPeak.word,
    time: ahaPeak.start,
    frame: ahaPeak.startFrame,
    peakDb: ahaPeak.peakDb,
  },
  cutPoints,
  words: wordMap,
};

fs.writeFileSync("reel-work/fibe-ipo/audio_map.json", JSON.stringify(audioMap, null, 2));
console.log(
  `AudioMap ready: ${audioMap.totalDuration}s + ${tailSeconds}s tail = ${audioMap.compositionDurationSec}s (${audioMap.compositionFrames}f) | ${audioMap.wordCount}w (${audioMap.wordsPerSecond} wps) | pauses>=0.18s: ${pauses.length} | cutPoints: ${cutPoints.length} | AHA peak: "${ahaPeak.word}" @ ${ahaPeak.start}s (f${ahaPeak.startFrame})`
);
console.log("Sentences:");
for (const s of sentenceStats) {
  console.log(`  S${s.sentenceId} [${s.start.toFixed(2)}s-${s.end.toFixed(2)}s] (${s.wps} wps): ${s.text}`);
}
console.log("CutPoints:");
for (const c of cutPoints) {
  console.log(`  f${c.frame} (${c.time}s) [${c.reason}] -> "${c.word}" (idx ${c.wordIndex})`);
}
