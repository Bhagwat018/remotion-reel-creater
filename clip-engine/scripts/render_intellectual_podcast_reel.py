#!/usr/bin/env python3
"""
VIRALPOD INTELLECTUAL ENGINE: Global Podcast Translation & Infographic Visualizer
==================================================================================
Transforms deep global intellectual podcasts (Huberman, Naval, Diary of a CEO)
into high-retention, broadcast-grade vertical reels:
- Top Half: Authentic Podcast Video Footage (Studio Mic / Deep Presence)
- Middle: Sleek Topic Mechanism Divider
- Bottom Half: Bespoke Kinetic Motion Infographic (Circadian Wave, Lux Comparison, Gauges)
- Audio: Pro Hindi Dubbed Voiceover + Ambient Chill Synth BGM
- Subtitles: Kinetic Karaoke Pop-Yellow Subtitles (Zero Clutter)
"""

import argparse
import asyncio
import json
import math
import os
import subprocess
import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).parent.parent
OUTPUT_DIR = ROOT / "output"
OUTPUT_DIR.mkdir(exist_ok=True)
CAPTIONS_DIR = ROOT / "captions"
CAPTIONS_DIR.mkdir(exist_ok=True)
ASSETS_DIR = ROOT / "assets"
ASSETS_DIR.mkdir(exist_ok=True)

OUT_W = 1080
OUT_H = 1920
FPS = 60

FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
FONT_BLACK = "/System/Library/Fonts/Supplemental/Arial Black.ttf"
FONT_IMPACT = "/System/Library/Fonts/Supplemental/Impact.ttf"
FONT_REGULAR = "/System/Library/Fonts/Supplemental/Arial.ttf"

def get_font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()

def create_static_layout_overlay(output_path: Path):
    """
    Creates the base static layout elements:
    - Top Status Header (0 - 150px)
    - Middle Divider Bar (850 - 950px)
    """
    img = Image.new("RGBA", (OUT_W, OUT_H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # 1. Top Header Bar (0 to 150px)
    draw.rectangle([0, 0, OUT_W, 150], fill=(5, 8, 18, 255))
    draw.line([(0, 150), (OUT_W, 150)], fill=(30, 41, 59, 255), width=2)

    font_tag = get_font(FONT_BOLD, 22)
    tag_text = "[ DECODING GENIUS // DR. ANDREW HUBERMAN ]"
    tb = draw.textbbox((0, 0), tag_text, font=font_tag)
    tw = tb[2] - tb[0]
    draw.text(((OUT_W - tw) // 2, 38), tag_text, font=font_tag, fill=(56, 189, 248, 255))

    font_title = get_font(FONT_BLACK, 36)
    title_text = "THE MORNING DOPAMINE PROTOCOL"
    tb2 = draw.textbbox((0, 0), title_text, font=font_title)
    tw2 = tb2[2] - tb2[0]
    draw.text(((OUT_W - tw2) // 2, 78), title_text, font=font_title, fill=(255, 255, 255, 255))

    # 2. Middle Divider Bar (850 to 950px)
    draw.rectangle([0, 850, OUT_W, 950], fill=(8, 12, 22, 255))
    # Top laser accent line (Cyan to Amber gradient)
    for x in range(OUT_W):
        t = x / OUT_W
        r = int(56 * (1 - t) + 245 * t)
        g = int(189 * (1 - t) + 158 * t)
        b = int(248 * (1 - t) + 11 * t)
        draw.line([(x, 850), (x, 852)], fill=(r, g, b, 255))
    draw.line([(0, 950), (OUT_W, 950)], fill=(30, 41, 59, 255), width=2)

    font_mid1 = get_font(FONT_BLACK, 38)
    mid1_text = "⚡ 10,000 LUX SUNLIGHT vs 300 LUX PHONE"
    b_m1 = draw.textbbox((0, 0), mid1_text, font=font_mid1)
    draw.text(((OUT_W - (b_m1[2] - b_m1[0])) // 2, 868), mid1_text, font=font_mid1, fill=(255, 255, 255, 255))

    font_mid2 = get_font(FONT_BOLD, 24)
    mid2_text = "Why scrolling in bed destroys your afternoon energy"
    b_m2 = draw.textbbox((0, 0), mid2_text, font=font_mid2)
    draw.text(((OUT_W - (b_m2[2] - b_m2[0])) // 2, 912), mid2_text, font=font_mid2, fill=(148, 163, 184, 255))

    img.save(str(output_path), "PNG")
    print(f"✅ Layout overlay saved: {output_path}")

SUBTITLE_CHUNKS = [
    (0.0, 2.2, ["DR.", "ANDREW", "HUBERMAN", "KA"], 1),
    (2.2, 4.2, ["EK", "SCIENTIFIC", "RULE", "HAI"], 1),
    (4.2, 7.0, ["JO", "AAPKI", "THAKAN", "KO", "KHATAM", "KAREGA"], 2),
    (7.0, 10.0, ["SUBAH", "UTHTE", "HI", "BISTAR", "ME", "PHONE"], 3),
    (10.0, 13.0, ["SCROLL", "KARNA", "CORTISOL", "AUR"], 2),
    (13.0, 16.2, ["DOPAMINE", "BASELINE", "CRASH", "KARTA", "HAI"], 2),
    (16.2, 19.8, ["HAMARI", "AANKHON", "ME", "SPECIAL", "CELLS"], 3),
    (19.8, 23.2, ["RETINAL", "GANGLION", "CELLS", "HOTE", "HAIN"], 1),
    (23.2, 26.5, ["JO", "SUNLIGHT", "SE", "ACTIVATE", "HOTE", "HAIN"], 1),
    (26.5, 29.5, ["PHONE", "KI", "SCREEN", "SIRF", "300", "LUX", "HAI"], 5),
    (29.5, 33.0, ["JABKI", "SUNLIGHT", "10,000+", "LUX", "HAI"], 2),
    (33.0, 36.5, ["33X", "ZYADA", "PHOTONS", "BHEJTI", "HAI"], 0),
    (36.5, 39.8, ["BAS", "SUBAH", "KE", "10", "MINUTE", "DIRECT"], 3),
    (39.8, 42.5, ["OUTDOOR", "SUNLIGHT", "ME", "JAIYE"], 1),
    (42.5, 45.2, ["YE", "DEGA", "DIN", "BHAR", "LASER", "FOCUS!"], 4),
]

def render_infographic_frames_video(
    total_frames: int,
    output_mp4: Path,
):
    """
    Renders an animated 60 FPS infographic video for the bottom zone (950 to 1920px = 970px height):
    - Circadian 24-Hour Neuro Sine Wave
    - Phone (300 Lux) vs Sunlight (10,000+ Lux) Comparison Pods
    - Kinetic Energy & Dopamine Progress Gauge
    - Built-in Kinetic Karaoke Pop-Yellow Subtitles
    - Bottom Attribution Pill
    """
    INFO_W = 1080
    INFO_H = 970

    card_w = 1000
    card_h = 670
    card_x = 40
    card_y = 10

    # Pre-render the static card background in PIL for maximum performance
    base_card = Image.new("RGBA", (INFO_W, INFO_H), (5, 8, 18, 255))
    draw = ImageDraw.Draw(base_card)

    # Obsidian glassmorphism container
    draw.rounded_rectangle(
        [card_x, card_y, card_x + card_w, card_y + card_h],
        radius=24,
        fill=(10, 16, 32, 245),
        outline=(56, 189, 248, 120),
        width=2
    )

    # Top laser accent line on container
    draw.line([(card_x + 20, card_y + 3), (card_x + card_w - 20, card_y + 3)], fill=(56, 189, 248, 255), width=3)

    # Telemetry Tag
    font_subtag = get_font(FONT_BOLD, 20)
    tag = "[ NEURAL CIRCUIT: RETINAL GANGLION CELLS ➔ SCN CLOCK ]"
    draw.text((card_x + 30, card_y + 18), tag, font=font_subtag, fill=(56, 189, 248, 230))

    # Section 1 Label
    font_sec = get_font(FONT_BOLD, 22)
    draw.text((card_x + 30, card_y + 54), "24-HOUR CIRCADIAN WAVE (CORTISOL & MELATONIN)", font=font_sec, fill=(255, 255, 255, 255))

    # Section 2: Two Lux HUD Pods
    # Pod A: Phone Screen in Bed (Red HUD)
    pod_a_x = card_x + 30
    pod_a_y = card_y + 195
    pod_a_w = 450
    pod_a_h = 240
    draw.rounded_rectangle([pod_a_x, pod_a_y, pod_a_x + pod_a_w, pod_a_y + pod_a_h], radius=16, fill=(25, 12, 16, 240), outline=(239, 68, 68, 160), width=2)
    draw.text((pod_a_x + 20, pod_a_y + 16), "📱 IN-BED SCREEN (ARTIFICIAL)", font=get_font(FONT_BOLD, 20), fill=(248, 113, 113, 255))
    draw.text((pod_a_x + 20, pod_a_y + 50), "300 LUX", font=get_font(FONT_BLACK, 46), fill=(239, 68, 68, 255))
    draw.text((pod_a_x + 20, pod_a_y + 115), "⚠️ Cortisol Rhythm Delayed", font=get_font(FONT_BOLD, 20), fill=(254, 202, 202, 255))
    draw.text((pod_a_x + 20, pod_a_y + 145), "❌ Dopamine Baseline Crashed", font=get_font(FONT_BOLD, 20), fill=(252, 165, 165, 255))
    draw.rounded_rectangle([pod_a_x + 20, pod_a_y + 185, pod_a_x + pod_a_w - 20, pod_a_y + 205], radius=6, fill=(40, 15, 20, 255))
    draw.rounded_rectangle([pod_a_x + 20, pod_a_y + 185, pod_a_x + 50, pod_a_y + 205], radius=6, fill=(239, 68, 68, 255))

    # Pod B: Outdoor Sunlight (Gold HUD)
    pod_b_x = card_x + 510
    pod_b_y = card_y + 195
    pod_b_w = 460
    pod_b_h = 240
    draw.rounded_rectangle([pod_b_x, pod_b_y, pod_b_x + pod_b_w, pod_b_y + pod_b_h], radius=16, fill=(28, 24, 10, 240), outline=(245, 158, 11, 220), width=2)
    draw.text((pod_b_x + 20, pod_b_y + 16), "☀️ OUTDOOR SUNLIGHT (NATURAL)", font=get_font(FONT_BOLD, 20), fill=(251, 191, 36, 255))
    draw.text((pod_b_x + 20, pod_b_y + 50), "10,000+ LUX", font=get_font(FONT_BLACK, 46), fill=(245, 158, 11, 255))
    draw.text((pod_b_x + 20, pod_b_y + 115), "⚡ 33x Photon Density Delivered", font=get_font(FONT_BOLD, 20), fill=(254, 243, 199, 255))
    draw.text((pod_b_x + 20, pod_b_y + 145), "✅ Peak Daytime Alertness & Focus", font=get_font(FONT_BOLD, 20), fill=(253, 230, 138, 255))
    draw.rounded_rectangle([pod_b_x + 20, pod_b_y + 185, pod_b_x + pod_b_w - 20, pod_b_y + 205], radius=6, fill=(45, 35, 15, 255))
    draw.rounded_rectangle([pod_b_x + 20, pod_b_y + 185, pod_b_x + pod_b_w - 20, pod_b_y + 205], radius=6, fill=(245, 158, 11, 255))

    # Attribution Pill (at relative y = 900px, which is 1850px in full reel)
    font_pill = get_font(FONT_BOLD, 22)
    pill_text = "ORIGINAL: HUBERMAN LAB PODCAST • HINDI DECODED"
    pb = draw.textbbox((0, 0), pill_text, font=font_pill)
    pw, ph = pb[2] - pb[0], pb[3] - pb[1]
    px = (INFO_W - pw) // 2
    py = 900
    draw.rounded_rectangle([px - 24, py - 8, px + pw + 24, py + ph + 8],
                           radius=14, fill=(15, 23, 42, 240), outline=(56, 189, 248, 180), width=1)
    draw.text((px, py), pill_text, font=font_pill, fill=(226, 232, 240, 255))

    # Subtitle font
    font_sub = get_font(FONT_IMPACT, 54)

    # Use OpenCV VideoWriter (1080 x 970)
    fourcc = cv2.VideoWriter_fourcc(*"mp4v")
    out_video = cv2.VideoWriter(str(output_mp4), fourcc, FPS, (INFO_W, INFO_H))

    print(f"🎬 Rendering {total_frames} frames of bespoke animated infographic + subtitles ({INFO_W}x{INFO_H} @ 60 FPS)...")

    wave_center_y = card_y + 125
    wave_start_x = card_x + 30
    wave_end_x = card_x + card_w - 30

    for f in range(total_frames):
        t_sec = f / float(FPS)
        frame_pil = base_card.copy()
        draw_f = ImageDraw.Draw(frame_pil)

        # 1. Animate Circadian Sine Wave
        phase = f * 0.06
        for x in range(wave_start_x, wave_end_x - 4, 4):
            rel_x1 = (x - wave_start_x) / float(wave_end_x - wave_start_x)
            rel_x2 = (x + 4 - wave_start_x) / float(wave_end_x - wave_start_x)
            y1 = int(wave_center_y + math.sin(rel_x1 * math.pi * 2 + phase) * 26)
            y2 = int(wave_center_y + math.sin(rel_x2 * math.pi * 2 + phase) * 26)
            draw_f.line([(x, y1), (x + 4, y2)], fill=(56, 189, 248, 255), width=3)

        # Pulsing Cortisol anchor node
        node_x = int(wave_start_x + ((f * 2) % (wave_end_x - wave_start_x)))
        rel_nx = (node_x - wave_start_x) / float(wave_end_x - wave_start_x)
        node_y = int(wave_center_y + math.sin(rel_nx * math.pi * 2 + phase) * 26)
        glow_r = int(7 + math.sin(f * 0.15) * 3)
        draw_f.ellipse([node_x - glow_r, node_y - glow_r, node_x + glow_r, node_y + glow_r], fill=(255, 215, 0, 255))

        # 2. Section 3: Animated Bottom Energy Progress Bar
        gauge_y = card_y + 465
        gauge_w = card_w - 60
        progress = min(0.94, (f / float(total_frames)) * 1.3)
        prog_w = int(gauge_w * progress)

        draw_f.rounded_rectangle([card_x + 30, gauge_y + 35, card_x + 30 + gauge_w, gauge_y + 60], radius=8, fill=(30, 41, 59, 255))
        draw_f.rounded_rectangle([card_x + 30, gauge_y + 35, card_x + 30 + prog_w, gauge_y + 60], radius=8, fill=(16, 185, 129, 255))

        pct = int(progress * 100)
        status_txt = f"NEURO-ENERGY RESET: {pct}% [OPTIMAL FOCUS]"
        draw_f.text((card_x + 30, gauge_y + 5), status_txt, font=get_font(FONT_BOLD, 22), fill=(52, 211, 153, 255))

        # 3. Dynamic Kinetic Subtitles at relative y = 750px (which is 1700px in reel)
        for c_start, c_end, words, pop_idx in SUBTITLE_CHUNKS:
            if c_start <= t_sec < c_end:
                chunk_dur = c_end - c_start
                rel_prog = (t_sec - c_start) / chunk_dur
                active_idx = min(len(words) - 1, int(rel_prog * len(words)))

                spaced_words = []
                total_w = 0
                for idx, w in enumerate(words):
                    wb = draw_f.textbbox((0, 0), w, font=font_sub)
                    w_width = wb[2] - wb[0]
                    spaced_words.append((w, w_width, idx == active_idx))
                    total_w += w_width + 16
                total_w -= 16

                cur_x = (INFO_W - total_w) // 2
                sub_y = 750

                for w_str, w_w, is_active in spaced_words:
                    fill_col = (255, 229, 0, 255) if is_active else (255, 255, 255, 255)
                    for ox in [-3, 0, 3]:
                        for oy in [-3, 0, 3]:
                            if ox != 0 or oy != 0:
                                draw_f.text((cur_x + ox, sub_y + oy), w_str, font=font_sub, fill=(0, 0, 0, 255))
                    draw_f.text((cur_x, sub_y), w_str, font=font_sub, fill=fill_col)
                    cur_x += w_w + 16
                break

        # Convert to BGR for OpenCV VideoWriter
        frame_np = cv2.cvtColor(np.array(frame_pil), cv2.COLOR_RGBA2BGR)
        out_video.write(frame_np)

    out_video.release()
    print(f"✅ Infographic + Kinetic Subtitles rendered: {output_mp4}")

def generate_karaoke_ass_hindi(output_ass: Path):
    """
    Builds clean, timed kinetic karaoke subtitles in Hinglish.
    Matched precisely to our 45.2s Hindi dubbed voiceover!
    """
    header = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: KaraokeHinglish,Impact,56,&H00FFFFFF&,&H0000FFFF&,&H00000000&,&H80000000&,-1,0,0,0,100,100,2,0,1,6,3,2,50,50,195,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    # Timed segments corresponding to our 45.2s voiceover:
    lines = [
        # 0.0 to 6.8s: "Dr. Andrew Huberman ka ek scientific rule hai..."
        ("0:00:00.10", "0:00:01.80", "{\\c&H0000FFFF&\\fscx108\\fscy108}DR. ANDREW{\\r} HUBERMAN KA"),
        ("0:00:01.80", "0:00:03.90", "EK {\\c&H0000FFFF&\\fscx108\\fscy108}SCIENTIFIC RULE{\\r} HAI"),
        ("0:00:03.90", "0:00:06.80", "JO AAPKI {\\c&H0000FFFF&\\fscx108\\fscy108}THAKAN KO{\\r} KHATAM KAREGA"),

        # 6.8 to 16.0s: "Subah uthte hi bistar me phone scroll karna..."
        ("0:00:06.80", "0:00:09.80", "SUBAH UTHTE HI {\\c&H0000FFFF&\\fscx108\\fscy108}BISTAR ME{\\r} PHONE"),
        ("0:00:09.80", "0:00:12.80", "SCROLL KARNA AAPKE {\\c&H0000FFFF&\\fscx108\\fscy108}CORTISOL AUR{\\r}"),
        ("0:00:12.80", "0:00:16.20", "DOPAMINE BASELINE KO {\\c&H0000FFFF&\\fscx108\\fscy108}CRASH{\\r} KARTA HAI"),

        # 16.2 to 26.5s: "Hamari aankhon me special retinal ganglion cells..."
        ("0:00:16.20", "0:00:19.40", "HAMARI AANKHON ME {\\c&H0000FFFF&\\fscx108\\fscy108}SPECIAL RETINAL{\\r}"),
        ("0:00:19.40", "0:00:22.80", "GANGLION CELLS {\\c&H0000FFFF&\\fscx108\\fscy108}NATURAL SUNLIGHT{\\r} SE"),
        ("0:00:22.80", "0:00:26.50", "HI {\\c&H0000FFFF&\\fscx108\\fscy108}ACTIVATE{\\r} HOTE HAIN"),

        # 26.5 to 35.0s: "Phone ki artificial light sirf 300 Lux..."
        ("0:00:26.50", "0:00:29.20", "PHONE KI SCREEN {\\c&H0000FFFF&\\fscx108\\fscy108}SIRF 300 LUX{\\r} HAI"),
        ("0:00:29.20", "0:00:32.40", "JABKI SUNLIGHT {\\c&H0000FFFF&\\fscx108\\fscy108}10,000 LUX SE ZYADA{\\r}"),
        ("0:00:32.40", "0:00:35.20", "PHOTONS {\\c&H0000FFFF&\\fscx108\\fscy108}RELEASE{\\r} KARTI HAI"),

        # 35.0 to 45.0s: "Bas subah ke 10 minute direct outdoor sunlight..."
        ("0:00:35.20", "0:00:38.20", "BAS SUBAH KE {\\c&H0000FFFF&\\fscx108\\fscy108}10 MINUTE DIRECT{\\r}"),
        ("0:00:38.20", "0:00:41.40", "OUTDOOR {\\c&H0000FFFF&\\fscx108\\fscy108}SUNLIGHT LIJIYE{\\r}"),
        ("0:00:41.40", "0:00:45.00", "YE DEGA {\\c&H0000FFFF&\\fscx108\\fscy108}DIN BHAR LASER FOCUS{\\r}!")
    ]

    with open(output_ass, "w", encoding="utf-8") as f:
        f.write(header)
        for start, end, text in lines:
            f.write(f"Dialogue: 0,{start},{end},KaraokeHinglish,,0,0,0,,{text}\n")
    print(f"✅ Timed Hinglish Subtitles written: {output_ass}")

def build_broadcast_podcast_reel(
    podcast_video: Path,
    voice_audio: Path,
    bgm_audio: Path,
    output_mp4: Path,
    duration: float = 45.2,
):
    """
    Composites the complete vertical master reel:
    1. Top: Podcast Video (1080x700 at y=150)
    2. Bottom: Animated Infographic Video (y=950)
    3. Layout Overlays (Header, Divider, Attribution Pill)
    4. Master Mixed Audio: Hindi Dub Voiceover + Ducked Ambient BGM
    5. Kinetic Subtitles
    """
    total_frames = int(duration * FPS)

    # 1. Generate Static Layout Overlay PNG
    overlay_png = ASSETS_DIR / "podcast_layout_overlay.png"
    create_static_layout_overlay(overlay_png)

    # 2. Render Animated Infographic MP4
    infographic_mp4 = ASSETS_DIR / "infographic_anim.mp4"
    render_infographic_frames_video(total_frames, infographic_mp4)

    # 3. Generate Subtitles ASS
    subtitles_ass = CAPTIONS_DIR / "huberman_dopamine_karaoke.ass"
    generate_karaoke_ass_hindi(subtitles_ass)

    # 4. Master Audio Mixing & Filter Complex
    # [0:v] Podcast video scaled & cropped to 1080x700
    # [1:v] Infographic animated video (1080x1920)
    # [2:v] Layout overlay PNG (1080x1920)
    # [3:a] Voiceover MP3
    # [4:a] BGM MP3
    filter_complex = (
        f"[0:v]scale=-2:700:flags=lanczos,crop={OUT_W}:700,"
        f"unsharp=5:5:0.7:5:5:0.0[v_huberman];"
        f"color=c=black:s={OUT_W}x{OUT_H}:r={FPS}:d={duration}[bg];"
        f"[bg][v_huberman]overlay=0:150[bg_hub];"
        f"[bg_hub][1:v]overlay=0:950[bg_info];"
        f"[bg_info][2:v]overlay=0:0[outv];"
        f"[4:a]volume=0.10[bgm_soft];"
        f"[3:a][bgm_soft]amix=inputs=2:duration=first:dropout_transition=2,"
        f"loudnorm=I=-14:LRA=7:tp=-1.5[outa]"
    )

    cmd = [
        "ffmpeg", "-y",
        "-t", str(duration),
        "-i", str(podcast_video),
        "-i", str(infographic_mp4),
        "-i", str(overlay_png),
        "-i", str(voice_audio),
        "-i", str(bgm_audio),
        "-filter_complex", filter_complex,
        "-map", "[outv]",
        "-map", "[outa]",
        "-c:v", "libx264",
        "-preset", "fast",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "256k",
        str(output_mp4)
    ]

    print("\n🚀 Executing FFmpeg Master Composition...")
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if res.returncode != 0:
        print("❌ FFmpeg Error:", res.stderr[-500:])
        return False

    print(f"🎉 MASTER DEMO REEL RENDERED SUCCESSFULLY!")
    print(f"   ▶ {output_mp4}")
    return True

if __name__ == "__main__":
    huberman_src = Path("/tmp/podcast_demo/huberman_sample.mp4")
    voice_src = Path("/tmp/podcast_demo/huberman_hindi_voice.mp3")
    bgm_src = Path("/tmp/podcast_demo/ambient_bgm.mp3")
    out_file = OUTPUT_DIR / "huberman_dopamine_protocol_demo.mp4"

    ok = build_broadcast_podcast_reel(
        podcast_video=huberman_src,
        voice_audio=voice_src,
        bgm_audio=bgm_src,
        output_mp4=out_file,
        duration=45.2,
    )
    if not ok:
        sys.exit(1)
