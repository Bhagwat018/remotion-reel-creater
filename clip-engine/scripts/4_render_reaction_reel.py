#!/usr/bin/env python3
"""
VIRALPOD 2.0: Render Reaction Reel Engine
==========================================
Composites 16:9 gameplay streams into broadcast-grade 1080x1920 vertical reels:
- 3 Layout Options:
    1. 'split'  : Top 45% = Streamer Facecam (Zoomed & Centered) + Neon Divider + Bottom 55% = Gameplay Action
    2. 'blur'   : Cinematic moving blurred background + 16:9 center video
    3. 'black'  : Classic matte letterbox (Ashim YT / CarryMinati 3-zone standard)
- Kinetic Karaoke Subtitles (MrBeast / Hormozi active yellow pop) burned via libass
- Studio-grade 60 FPS, Lanczos scaling, unsharp edge mask, CRF 15 (Ultra-HD master)
"""

import argparse
import json
import math
import os
import re
import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

# ── Paths ──────────────────────────────────────────────────────────────────────
ROOT = Path(__file__).parent.parent
DOWNLOADS_DIR = ROOT / "downloads"
CAPTIONS_DIR  = ROOT / "captions"
CLIPS_DIR     = ROOT / "clips"
OUTPUT_DIR    = ROOT / "output"
ASSETS_DIR    = ROOT / "assets"
MODELS_DIR    = ROOT / "models"

CLIPS_DIR.mkdir(exist_ok=True)
OUTPUT_DIR.mkdir(exist_ok=True)
ASSETS_DIR.mkdir(exist_ok=True)

OUT_W, OUT_H = 1080, 1920
FONT_PATH = "/System/Library/Fonts/Supplemental/Impact.ttf"
if not os.path.exists(FONT_PATH):
    FONT_PATH = "/System/Library/Fonts/Supplemental/Arial Black.ttf"

# FFmpeg with libass support
FFMPEG_BIN = "/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg"
if not os.path.exists(FFMPEG_BIN):
    FFMPEG_BIN = "ffmpeg"

# ── Generate Viral Header Overlay PNG ──────────────────────────────────────────
def create_header_overlay(
    creator_name: str,
    hook_text: str,
    output_png: Path,
    glow_color: str = "#FF1A1A",
    layout: str = "black",
    credit_suffix: str = "GTA 6 REACTION",
) -> Path:
    """
    Creates a transparent 1080x1920 overlay image matching the layout.
    """
    img = Image.new("RGBA", (OUT_W, OUT_H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    creator_upper = creator_name.upper().strip()
    hook_upper = hook_text.upper().strip()

    if layout in ["split", "split4060"]:
        if layout == "split4060":
            # 40/60 Split Layout (Tyrone Style with Top 160px Padding + Middle White Text, No Shadow)
            top_pad = 160
            fc_top = 160
            fc_bot = 800
            band_y1 = 800
            band_y2 = 920

            # Top Padding Bar (y = 0 to 160) for Status Bar & Header Breathing Room
            draw.rectangle([0, 0, OUT_W, top_pad], fill=(0, 0, 0, 255))
            draw.line([(0, top_pad), (OUT_W, top_pad)], fill=(45, 45, 55, 255), width=2)

            # Middle Band Background (y = 800 to 920)
            draw.rectangle([0, band_y1, OUT_W, band_y2], fill=(0, 0, 0, 255))
            # Subtle minimalist border lines (clean gray, no red glow)
            draw.line([(0, band_y1), (OUT_W, band_y1)], fill=(45, 45, 55, 255), width=2)
            draw.line([(0, band_y2), (OUT_W, band_y2)], fill=(45, 45, 55, 255), width=2)

            font_size_line1 = 36
            font_size_line2 = 50
            font1 = ImageFont.truetype(FONT_PATH, font_size_line1)
            font2 = ImageFont.truetype(FONT_PATH, font_size_line2)

            b1 = draw.textbbox((0, 0), creator_upper, font=font1)
            w1, h1 = b1[2] - b1[0], b1[3] - b1[1]

            b2 = draw.textbbox((0, 0), hook_upper, font=font2)
            w2, h2 = b2[2] - b2[0], b2[3] - b2[1]

            max_w = OUT_W - 80
            if w2 > max_w:
                scale = max_w / w2
                font_size_line2 = max(36, int(font_size_line2 * scale))
                font2 = ImageFont.truetype(FONT_PATH, font_size_line2)
                b2 = draw.textbbox((0, 0), hook_upper, font=font2)
                w2, h2 = b2[2] - b2[0], b2[3] - b2[1]

            total_h = h1 + 8 + h2
            start_y = band_y1 + (band_y2 - band_y1 - total_h) // 2

            x1 = (OUT_W - w1) // 2
            y1 = start_y
            x2 = (OUT_W - w2) // 2
            y2 = y1 + h1 + 8

            # Simple Crisp White Text - ZERO SHADOW, ZERO NEON GLOW (User Rule)
            draw.text((x1, y1), creator_upper, font=font1, fill=(255, 255, 255, 255))
            draw.text((x2, y2), hook_upper, font=font2, fill=(255, 255, 255, 255))

            # Facecam Side Vignette (fc_top to fc_bot)
            vignette_layer = Image.new("RGBA", (OUT_W, OUT_H), (0, 0, 0, 0))
            v_draw = ImageDraw.Draw(vignette_layer)
            feather_w = 60
            for i in range(feather_w):
                alpha = int(220 * (1.0 - i / float(feather_w)) ** 1.5)
                v_draw.line([(i, fc_top), (i, fc_bot)], fill=(0, 0, 0, alpha))
                v_draw.line([(OUT_W - 1 - i, fc_top), (OUT_W - 1 - i, fc_bot)], fill=(0, 0, 0, alpha))
            img = Image.alpha_composite(img, vignette_layer)
            draw = ImageDraw.Draw(img)

            # Bottom Bar: 1640 to 1920px (280px balanced zone for subtitles)
            draw.rectangle([0, 1640, OUT_W, OUT_H], fill=(0, 0, 0, 255))
            draw.line([(0, 1640), (OUT_W, 1640)], fill=(45, 45, 55, 255), width=2)

            # Single Bottom Attribution Pill at y = 1840
            arial_path = "/System/Library/Fonts/Supplemental/Arial.ttf"
            if not os.path.exists(arial_path):
                arial_path = FONT_PATH
            font_pill = ImageFont.truetype(arial_path, 24)
            pill_text = f"ORIGINAL: {creator_upper} • {credit_suffix.upper()}"
            pb = draw.textbbox((0, 0), pill_text, font=font_pill)
            pw, ph = pb[2] - pb[0], pb[3] - pb[1]
            px = (OUT_W - pw) // 2
            py = 1840

            pad_x, pad_y = 28, 10
            draw.rounded_rectangle([px - pad_x, py - pad_y, px + pw + pad_x, py + ph + pad_y],
                                   radius=16, fill=(20, 20, 25, 240), outline=(60, 60, 70, 255), width=1)
            draw.text((px, py), pill_text, font=font_pill, fill=(200, 200, 210, 255))

        else:
            # Classic Split Layout (Top Header Bar 0 to 220px)
            draw.rectangle([0, 0, OUT_W, 220], fill=(0, 0, 0, 255))
            font_size_line1 = 54
            font_size_line2 = 66
            font1 = ImageFont.truetype(FONT_PATH, font_size_line1)
            font2 = ImageFont.truetype(FONT_PATH, font_size_line2)

            b1 = draw.textbbox((0, 0), creator_upper, font=font1)
            w1, h1 = b1[2] - b1[0], b1[3] - b1[1]

            b2 = draw.textbbox((0, 0), hook_upper, font=font2)
            w2, h2 = b2[2] - b2[0], b2[3] - b2[1]

            max_w = OUT_W - 80
            if w2 > max_w:
                scale = max_w / w2
                font_size_line2 = max(42, int(font_size_line2 * scale))
                font2 = ImageFont.truetype(FONT_PATH, font_size_line2)
                b2 = draw.textbbox((0, 0), hook_upper, font=font2)
                w2, h2 = b2[2] - b2[0], b2[3] - b2[1]

            y1 = 45
            x1 = (OUT_W - w1) // 2
            y2 = y1 + h1 + 18
            x2 = (OUT_W - w2) // 2

            # Crisp White Text, No Shadow
            draw.text((x1, y1), creator_upper, font=font1, fill=(255, 255, 255, 255))
            draw.text((x2, y2), hook_upper, font=font2, fill=(255, 255, 255, 255))

            # Bottom Bar
            draw.rectangle([0, 1546, OUT_W, OUT_H], fill=(0, 0, 0, 255))
            arial_path = "/System/Library/Fonts/Supplemental/Arial.ttf"
            if not os.path.exists(arial_path):
                arial_path = FONT_PATH
            font_pill = ImageFont.truetype(arial_path, 24)
            pill_text = f"ORIGINAL: {creator_upper} • {credit_suffix.upper()}"
            pb = draw.textbbox((0, 0), pill_text, font=font_pill)
            pw, ph = pb[2] - pb[0], pb[3] - pb[1]
            px = (OUT_W - pw) // 2
            py = 1850
            draw.rounded_rectangle([px - 28, py - 10, px + pw + 28, py + ph + 10],
                                   radius=16, fill=(20, 20, 25, 240), outline=(60, 60, 70, 255), width=1)
            draw.text((px, py), pill_text, font=font_pill, fill=(200, 200, 210, 255))

    else:
        # Black / Blur Layout: Standard 3-Zone (0 to 490px top, 1430 to 1920px bottom)
        draw.rectangle([0, 0, OUT_W, 490], fill=(0, 0, 0, 255))
        draw.rectangle([0, 1430, OUT_W, OUT_H], fill=(0, 0, 0, 255))

        for i in range(20):
            alpha = int(255 * (1.0 - i / 20.0))
            draw.line([(0, 490 + i), (OUT_W, 490 + i)], fill=(0, 0, 0, alpha))
            draw.line([(0, 1430 - i), (OUT_W, 1430 - i)], fill=(0, 0, 0, alpha))

        font_size_line1 = 82
        font_size_line2 = 94
        font1 = ImageFont.truetype(FONT_PATH, font_size_line1)
        font2 = ImageFont.truetype(FONT_PATH, font_size_line2)

        b1 = draw.textbbox((0, 0), creator_upper, font=font1)
        w1, h1 = b1[2] - b1[0], b1[3] - b1[1]

        b2 = draw.textbbox((0, 0), hook_upper, font=font2)
        w2, h2 = b2[2] - b2[0], b2[3] - b2[1]

        max_w = OUT_W - 80
        if w2 > max_w:
            scale = max_w / w2
            font_size_line2 = max(54, int(font_size_line2 * scale))
            font2 = ImageFont.truetype(FONT_PATH, font_size_line2)
            b2 = draw.textbbox((0, 0), hook_upper, font=font2)
            w2, h2 = b2[2] - b2[0], b2[3] - b2[1]

        y1 = 150
        x1 = (OUT_W - w1) // 2
        y2 = y1 + h1 + 45
        x2 = (OUT_W - w2) // 2

        glow_layer = Image.new("RGBA", (OUT_W, OUT_H), (0, 0, 0, 0))
        glow_draw = ImageDraw.Draw(glow_layer)
        glow_rgba = (255, 20, 20, 255) if glow_color == "#FF1A1A" else (255, 180, 0, 255)
        for spread in [4, 8, 14, 20, 28]:
            for dx, dy in [(-spread, 0), (spread, 0), (0, -spread), (0, spread), (-spread, -spread), (spread, spread)]:
                glow_draw.text((x2 + dx, y2 + dy), hook_upper, font=font2, fill=glow_rgba)
        glow_layer = glow_layer.filter(ImageFilter.GaussianBlur(18))
        img = Image.alpha_composite(img, glow_layer)
        draw = ImageDraw.Draw(img)

        draw.text((x1, y1), creator_upper, font=font1, fill=(255, 255, 255, 255),
                  stroke_width=5, stroke_fill=(0, 0, 0, 255))
        bright_red = (255, 30, 30, 255) if glow_color == "#FF1A1A" else (255, 210, 0, 255)
        draw.text((x2, y2), hook_upper, font=font2, fill=bright_red,
                  stroke_width=4, stroke_fill=(30, 0, 0, 255))

    # Bottom Creator Credit Pill (for black / blur layout only)
    if layout in ["black", "blur"]:
        credit_font = ImageFont.truetype(FONT_PATH, 28)
        credit_text = f"ORIGINAL: {creator_upper} • {credit_suffix.upper()}"
        c_bbox = draw.textbbox((0, 0), credit_text, font=credit_font)
        cw, ch = c_bbox[2] - c_bbox[0], c_bbox[3] - c_bbox[1]
        cx = (OUT_W - cw) // 2
        cy = 1780

        pill_pad_x = 24
        pill_pad_y = 10
        draw.rounded_rectangle(
            [cx - pill_pad_x, cy - pill_pad_y, cx + cw + pill_pad_x, cy + ch + pill_pad_y],
            radius=14,
            fill=(25, 25, 30, 230),
            outline=(60, 60, 75, 255),
            width=2,
        )
        draw.text((cx, cy), credit_text, font=credit_font, fill=(180, 185, 200, 255))

    img.save(output_png, "PNG")
    return output_png

# ── Generate Outro Card Overlay PNG ───────────────────────────────────────────
def create_outro_overlay(
    output_png: Path,
    question_text: str = "GTA 6 WORTH THE 12-YEAR WAIT?",
    tag_text: str = "[ VIRAL GAMING COMMUNITY ]",
    cta_text: str = "FOLLOW @viralpod.in FOR DAILY BANGERS",
) -> Path:
    """
    Renders a futuristic dark glassmorphism Outro Card in the lower zone (y = 1530 to 1830)
    to drive high follower conversion and comment debate.
    """
    img = Image.new("RGBA", (OUT_W, OUT_H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    card_x1, card_y1 = 60, 1650
    card_x2, card_y2 = OUT_W - 60, 1890

    draw.rounded_rectangle([card_x1, card_y1, card_x2, card_y2], radius=24, fill=(10, 15, 25, 245), outline=(255, 30, 30, 255), width=3)
    draw.line([(card_x1 + 30, card_y1), (card_x2 - 30, card_y1)], fill=(255, 80, 80, 255), width=5)

    arial_bold = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
    if not os.path.exists(arial_bold):
        arial_bold = FONT_PATH

    font_tag = ImageFont.truetype(arial_bold, 20)
    font_q = ImageFont.truetype(FONT_PATH, 40)
    font_cta = ImageFont.truetype(arial_bold, 22)

    # Sanitize emoji glyphs not in font
    clean_q = question_text.replace("👇", "").replace("😱", "").replace("💀", "").replace("🔥", "").replace("⚡", "").strip()
    clean_tag = tag_text.replace("⚡", "").strip()
    clean_cta = cta_text.replace("🔥", "").strip()

    tb = draw.textbbox((0, 0), clean_tag, font=font_tag)
    tw = tb[2] - tb[0]
    draw.text(((OUT_W - tw) // 2, card_y1 + 18), clean_tag, font=font_tag, fill=(255, 190, 0, 255))

    qb = draw.textbbox((0, 0), clean_q, font=font_q)
    qw = qb[2] - qb[0]
    draw.text(((OUT_W - qw) // 2, card_y1 + 58), clean_q, font=font_q, fill=(255, 255, 255, 255))

    btn_w, btn_h = 640, 58
    btn_x = (OUT_W - btn_w) // 2
    btn_y = card_y1 + 135
    draw.rounded_rectangle([btn_x, btn_y, btn_x + btn_w, btn_y + btn_h], radius=31, fill=(255, 20, 40, 255))
    bb = draw.textbbox((0, 0), clean_cta, font=font_cta)
    bw = bb[2] - bb[0]
    draw.text(((OUT_W - bw) // 2, btn_y + 18), clean_cta, font=font_cta, fill=(255, 255, 255, 255))

    img.save(output_png, "PNG")
    return output_png

# ── Composite Video with FFmpeg ────────────────────────────────────────────────
def render_reel_video(
    source_video: Path,
    start_sec: float,
    duration: float,
    overlay_png: Path,
    output_mp4: Path,
    fps: int = 60,
    layout: str = "split4060",
    ass_path: Path = None,
    split_crops: dict = None,
    enable_outro: bool = True,
    outro_question: str = "GTA 6 WORTH THE 12-YEAR WAIT? 👇",
    meme_insert: str = "none",
    meme_at: float = None,
    gp_crop_x: str = "auto",
) -> bool:
    """
    Broadcast-grade FFmpeg compositor supporting:
    - 4 Layouts: 'split4060' (Tyrone 40/60 viral standard), 'split' (classic 3-tier), 'blur', 'black'
    - Curated OG Meme Stinger Inserts (Flight scream, Speed serious, CJ here we go, GTA Wasted)
    - Embedded kinetic karaoke subtitles (.ass)
    - Animated Outro Card in last 2.8s for engagement retention
    - EBU R128 loudness normalization (-14 LUFS standard)
    - 60 FPS Studio Master (CRF 15, Lanczos + Unsharp)
    """
    print(f"\n🎬 Rendering Broadcast 9:16 Reel: {output_mp4.name}")
    print(f"   Time window: {start_sec:.1f}s → {start_sec + duration:.1f}s ({duration:.1f}s)")
    print(f"   Layout: {layout.upper()} | Subtitles: {'YES' if ass_path else 'NO'} | Meme: {meme_insert.upper()} | FPS: {fps}")

    # Prepare subtitle filter string if enabled
    ass_filter = ""
    if ass_path and ass_path.exists():
        escaped_ass = str(ass_path).replace("\\", "/").replace(":", "\\:").replace("'", "\\'")
        ass_filter = f",ass='{escaped_ass}'"

    # Outro Card setup
    outro_png = None
    outro_start = 0.0
    if enable_outro and duration > 6.0:
        outro_start = round(duration - 2.8, 2)
        outro_png = ASSETS_DIR / f"outro_{output_mp4.stem}.png"
        create_outro_overlay(outro_png, question_text=outro_question)

    # Resolve OG Meme Stinger File
    meme_file = None
    if meme_insert and meme_insert != "none":
        memes_dir = ROOT / "assets" / "memes"
        meme_map = {
            "cj": memes_dir / "og_cj_here_we_go.mp4",
            "wasted": memes_dir / "og_gta_wasted.mp4",
            "flight": memes_dir / "og_flight_scream.mp4",
            "speed": memes_dir / "og_speed_serious.mp4",
        }
        if meme_insert in meme_map and meme_map[meme_insert].exists():
            meme_file = meme_map[meme_insert]
        elif Path(meme_insert).exists():
            meme_file = Path(meme_insert)
        if meme_file:
            print(f"   ⚡ OG Meme Stinger Loaded: {meme_file.name}")

    inputs = [
        FFMPEG_BIN, "-y",
        "-ss", str(start_sec),
        "-i", str(source_video),       # Input 0: Source Video
        "-i", str(overlay_png),        # Input 1: Overlay PNG
    ]
    cur_idx = 2
    outro_idx = None
    if outro_png and outro_png.exists():
        inputs += ["-i", str(outro_png)]  # Input 2 (or next): Outro PNG
        outro_idx = cur_idx
        cur_idx += 1

    meme_idx = None
    if meme_file and meme_file.exists():
        inputs += ["-ss", "0.0", "-i", str(meme_file)]  # Meme Input
        meme_idx = cur_idx
        cur_idx += 1

    inputs += ["-t", str(duration)]

    audio_filter = ""
    has_mixed_audio = False

    if layout == "split4060":
        # 40/60 Split Layout (Tyrone Style - Screen-Dominant 77% Fill):
        # Top Padding: y = 0 to 160px (Clean 160px Status Bar Buffer - User Mandate)
        # Top Facecam: y = 160 to 800px (Streamer Reaction / 640px height)
        # Middle Banner: y = 800 to 920px (Simple Crisp White Text, No Shadow / 120px height)
        # Bottom Gameplay: y = 920 to 1640px (10% Zoomed 1080x720, 720px height / Zero Black Abyss)
        # Lower-Third: y = 1640 to 1920px (280px Subtitle & Attribution Zone)
        fc = split_crops["facecam_crop"]
        gp = split_crops["gameplay_crop"]
        dyn_fc = split_crops.get("dynamic_facecam")

        if dyn_fc:
            fc1 = dyn_fc["crop1"]
            fc2 = dyn_fc["crop2"]
            t_sw = dyn_fc["t_switch"]
            if meme_idx is not None:
                m_start = round(meme_at if meme_at is not None else duration * 0.45, 2)
                m_end = round(m_start + 1.8, 2)
                fc_filter = (
                    f"[0:v]split=3[v_fc1][v_fc2][v_gp];"
                    f"[{meme_idx}:v]scale={OUT_W}:640:flags=lanczos[meme_sc];"
                    f"[v_fc1]crop={fc1['w']}:{fc1['h']}:{fc1['x']}:{fc1['y']},"
                    f"scale={OUT_W}:640:flags=lanczos,unsharp=5:5:0.7:5:5:0.0[fc1_sc];"
                    f"[v_fc2]crop={fc2['w']}:{fc2['h']}:{fc2['x']}:{fc2['y']},"
                    f"scale={OUT_W}:640:flags=lanczos,unsharp=5:5:0.7:5:5:0.0[fc2_sc];"
                    f"[fc1_sc][fc2_sc]overlay=0:0:enable='gte(t,{t_sw})'[fc_switched];"
                    f"[fc_switched][meme_sc]overlay=0:0:enable='between(t,{m_start},{m_end})'[fc_scaled];"
                )
                delay_ms = int(m_start * 1000)
                audio_filter = (
                    f";[{meme_idx}:a]adelay={delay_ms}|{delay_ms},volume=1.4[meme_aud];"
                    f"[0:a][meme_aud]amix=inputs=2:duration=first:dropout_transition=2,"
                    f"loudnorm=I=-14:LRA=7:tp=-1.5[outa]"
                )
                has_mixed_audio = True
            else:
                fc_filter = (
                    f"[0:v]split=3[v_fc1][v_fc2][v_gp];"
                    f"[v_fc1]crop={fc1['w']}:{fc1['h']}:{fc1['x']}:{fc1['y']},"
                    f"scale={OUT_W}:640:flags=lanczos,unsharp=5:5:0.7:5:5:0.0[fc1_sc];"
                    f"[v_fc2]crop={fc2['w']}:{fc2['h']}:{fc2['x']}:{fc2['y']},"
                    f"scale={OUT_W}:640:flags=lanczos,unsharp=5:5:0.7:5:5:0.0[fc2_sc];"
                    f"[fc1_sc][fc2_sc]overlay=0:0:enable='gte(t,{t_sw})'[fc_scaled];"
                )
        elif meme_idx is not None:
            m_start = round(meme_at if meme_at is not None else duration * 0.45, 2)
            m_end = round(m_start + 1.8, 2)
            fc_filter = (
                f"[0:v]split=2[v_fc][v_gp];"
                f"[{meme_idx}:v]scale={OUT_W}:640:flags=lanczos[meme_sc];"
                f"[v_fc]crop={fc['w']}:{fc['h']}:{fc['x']}:{fc['y']},"
                f"scale={OUT_W}:640:flags=lanczos,unsharp=5:5:0.7:5:5:0.0[fc_orig];"
                f"[fc_orig][meme_sc]overlay=0:0:enable='between(t,{m_start},{m_end})'[fc_scaled];"
            )
            # Mix meme audio seamlessly at climax
            delay_ms = int(m_start * 1000)
            audio_filter = (
                f";[{meme_idx}:a]adelay={delay_ms}|{delay_ms},volume=1.4[meme_aud];"
                f"[0:a][meme_aud]amix=inputs=2:duration=first:dropout_transition=2,"
                f"loudnorm=I=-14:LRA=7:tp=-1.5[outa]"
            )
            has_mixed_audio = True
        else:
            fc_filter = (
                f"[0:v]split=2[v_fc][v_gp];"
                f"[v_fc]crop={fc['w']}:{fc['h']}:{fc['x']}:{fc['y']},"
                f"scale={OUT_W}:640:flags=lanczos,unsharp=5:5:0.7:5:5:0.0[fc_scaled];"
            )

        # Determine horizontal alignment for gameplay crop to eliminate streamer webcam leak
        crop_x_expr = "(in_w-out_w)/2"
        if gp_crop_x == "left":
            gp_filter = f"[v_gp]crop=1900:1266:0:174,scale={OUT_W}:720:flags=lanczos,"
        elif gp_crop_x == "right":
            gp_filter = f"[v_gp]scale=-2:720:flags=lanczos,crop={OUT_W}:720:(in_w-out_w):0,"
        elif gp_crop_x == "auto":
            fc_x = fc.get("x", 0)
            src_w = split_crops.get("video_w", 1920)
            if fc_x > src_w * 0.45:
                gp_filter = f"[v_gp]crop=1900:1266:0:174,scale={OUT_W}:720:flags=lanczos,"
            elif fc_x < src_w * 0.25:
                gp_filter = f"[v_gp]scale=-2:720:flags=lanczos,crop={OUT_W}:720:(in_w-out_w):0,"
            else:
                gp_filter = f"[v_gp]scale=-2:720:flags=lanczos,crop={OUT_W}:720:(in_w-out_w)/2:0,"
        else:
            gp_filter = f"[v_gp]scale=-2:720:flags=lanczos,crop={OUT_W}:720:{gp_crop_x}:0,"

        filter_complex = (
            fc_filter +
            gp_filter +
            f"unsharp=5:5:0.6:5:5:0.0,"
            f"eq=contrast=1.06:brightness=0.01:saturation=1.12[gp_scaled];"
            f"color=c=black:s={OUT_W}x{OUT_H}:r={fps}:d={duration}[bg];"
            f"[bg][fc_scaled]overlay=0:160[bg_fc];"
            f"[bg_fc][gp_scaled]overlay=0:920[v_split];"
            f"[v_split][1:v]overlay=0:0:format=auto[v_over]"
        )
        if outro_idx is not None:
            filter_complex += (
                f";[v_over]null{ass_filter}[v_sub];"
                f"[v_sub][{outro_idx}:v]overlay=0:0:enable='gte(t,{outro_start})':format=auto[outv]"
            )
        else:
            filter_complex += f";[v_over]null{ass_filter}[outv]"
        filter_complex += audio_filter

    elif layout == "split":
        # Classic 3-Tier Split layout: Top (0-220), Facecam (220-930), Gameplay (938-1546), Subtitles (1546-1920)
        fc = split_crops["facecam_crop"]
        gp = split_crops["gameplay_crop"]

        filter_complex = (
            f"[0:v]split=2[v_fc][v_gp];"
            f"[v_fc]crop={fc['w']}:{fc['h']}:{fc['x']}:{fc['y']},"
            f"scale={OUT_W}:710:flags=lanczos,"
            f"unsharp=5:5:0.7:5:5:0.0[fc_scaled];"
            f"[v_gp]scale={OUT_W}:608:flags=lanczos,"
            f"unsharp=5:5:0.6:5:5:0.0,"
            f"eq=contrast=1.06:brightness=0.01:saturation=1.12[gp_scaled];"
            f"color=c=black:s={OUT_W}x{OUT_H}:r={fps}:d={duration}[bg];"
            f"[bg][fc_scaled]overlay=0:220[bg_fc];"
            f"[bg_fc][gp_scaled]overlay=0:938[v_split];"
            f"[v_split][1:v]overlay=0:0:format=auto[v_over]"
        )
        if outro_idx is not None:
            filter_complex += f";[v_over][{outro_idx}:v]overlay=0:0:enable='gte(t,{outro_start})':format=auto{ass_filter}[outv]"
        else:
            filter_complex += f";[v_over]null{ass_filter}[outv]"

    elif layout == "blur":
        # Cinematic blurred background + sharpened 16:9 center video
        filter_complex = (
            f"[0:v]scale={OUT_W}:{OUT_H}:force_original_aspect_ratio=increase,"
            f"crop={OUT_W}:{OUT_H},"
            f"boxblur=30:5,"
            f"colorchannelmixer=aa=1:rr=0.45:gg=0.45:bb=0.45[bg];"
            f"[0:v]scale={OUT_W}:-2:flags=lanczos,"
            f"unsharp=5:5:0.7:5:5:0.0[scaled_vid];"
            f"[bg][scaled_vid]overlay=(W-w)/2:(H-h)/2[base];"
            f"[base][1:v]overlay=0:0:format=auto[v_over]"
        )
        if outro_idx is not None:
            filter_complex += f";[v_over][{outro_idx}:v]overlay=0:0:enable='gte(t,{outro_start})':format=auto{ass_filter}[outv]"
        else:
            filter_complex += f";[v_over]null{ass_filter}[outv]"

    else:
        # Inky deep black letterbox
        filter_complex = (
            f"[0:v]scale={OUT_W}:-2:flags=lanczos,"
            f"unsharp=5:5:0.7:5:5:0.0[scaled_vid];"
            f"color=c=black:s={OUT_W}x{OUT_H}:r={fps}:d={duration}[bg];"
            f"[bg][scaled_vid]overlay=(W-w)/2:(H-h)/2[base];"
            f"[base][1:v]overlay=0:0:format=auto[v_over]"
        )
        if outro_idx is not None:
            filter_complex += f";[v_over][{outro_idx}:v]overlay=0:0:enable='gte(t,{outro_start})':format=auto{ass_filter}[outv]"
        else:
            filter_complex += f";[v_over]null{ass_filter}[outv]"

    cmd = inputs + [
        "-filter_complex", filter_complex,
        "-map", "[outv]",
    ]
    if has_mixed_audio:
        cmd += ["-map", "[outa]"]
    else:
        cmd += ["-map", "0:a?", "-af", "loudnorm=I=-14:LRA=7:tp=-1.5"]

    cmd += [
        "-c:v", "libx264",
        "-profile:v", "high",
        "-level", "4.2",
        "-crf", "15",
        "-preset", "slow",
        "-b:v", "12M",
        "-maxrate", "16M",
        "-bufsize", "24M",
        "-pix_fmt", "yuv420p",
        "-colorspace", "bt709",
        "-color_primaries", "bt709",
        "-color_trc", "bt709",
        "-color_range", "pc",
        "-r", str(fps),
        "-c:a", "aac",
        "-b:a", "320k",
        "-ar", "48000",
        "-movflags", "+faststart",
        str(output_mp4),
        "-loglevel", "warning",
    ]

    result = subprocess.run(cmd)
    if result.returncode != 0:
        print(f"❌ FFmpeg composite failed for: {output_mp4.name}")
        return False

    size_mb = output_mp4.stat().st_size / 1024 / 1024
    print(f"✅ Rendered in Master Ultra-HD: {output_mp4.name} ({size_mb:.1f} MB, {fps}fps)")
    return True

# ── Main ───────────────────────────────────────────────────────────────────────
def main():
    parser = argparse.ArgumentParser(description="Render 9:16 reaction reel matching CarryMinati/Ashim YT style")
    parser.add_argument("--video-id", required=True, help="Video ID of downloaded file")
    parser.add_argument("--creator", default="CARRY MINATI", help="Creator name for Line 1 (default: CARRY MINATI)")
    parser.add_argument("--hook", default=None, help="Action hook for Line 2 (e.g. CRAZY REACTION)")
    parser.add_argument("--start", type=float, default=None, help="Custom start second (optional)")
    parser.add_argument("--duration", type=float, default=None, help="Custom duration in seconds (optional)")
    parser.add_argument("--layout", choices=["black", "blur", "split", "split4060"], default="split4060", help="Layout: 'split4060' (40/60 Tyrone ratio), 'split' (classic 3-tier), 'black', or 'blur'")
    parser.add_argument("--meme-insert", choices=["cj", "wasted", "flight", "speed", "none"], default="none", help="OG meme stinger to insert at climax")
    parser.add_argument("--meme-at", type=float, default=None, help="Timestamp (sec) to trigger meme insert (default: 45 percent into clip)")
    parser.add_argument("--ass", help="Path to custom .ass karaoke subtitle file")
    parser.add_argument("--facecam-crop", default=None, help="Manual facecam crop 'x,y,w,h'")
    parser.add_argument("--gp-crop-x", default="auto", help="Gameplay horizontal crop: 'auto', 'left', 'center', 'right', or expression")
    parser.add_argument("--no-subtitles", action="store_true", help="Disable karaoke subtitles")
    parser.add_argument("--outro-question", default="GTA 6 WORTH THE 12-YEAR WAIT? 👇", help="Question for the outro card")
    parser.add_argument("--credit-suffix", default=None, help="Suffix for bottom attribution pill (e.g. 'FEARS TO FATHOM')")
    parser.add_argument("--no-outro", action="store_true", help="Disable outro card")
    args = parser.parse_args()

    video_id = args.video_id

    # Find source video
    source_file = None
    for ext in [".mp4", ".mkv", ".webm"]:
        p = DOWNLOADS_DIR / f"{video_id}{ext}"
        if p.exists():
            source_file = p
            break

    if not source_file:
        sys.exit(f"❌ Source video not found in {DOWNLOADS_DIR} for ID: {video_id}")

    # Subtitles detection
    ass_path = None
    if not args.no_subtitles:
        if args.ass:
            p = Path(args.ass)
            if p.exists():
                ass_path = p
        else:
            default_ass = CAPTIONS_DIR / f"{video_id}_karaoke.ass"
            if default_ass.exists():
                ass_path = default_ass

    # Facecam crops detection for split layout
    split_crops = None
    if args.layout in ["split", "split4060"]:
        if args.facecam_crop:
            if "->" in args.facecam_crop:
                p1, p2 = args.facecam_crop.split("->")
                c1_str, t_sw_str = p1.split("@")
                c1 = [int(v.strip()) for v in c1_str.split(",")]
                t_sw = float(t_sw_str.strip())
                c2 = [int(v.strip()) for v in p2.split(",")]
                split_crops = {
                    "facecam_crop": {"x": c1[0], "y": c1[1], "w": c1[2], "h": c1[3]},
                    "gameplay_crop": {"x": 0, "y": 0, "w": 1920, "h": 1080},
                    "dynamic_facecam": {
                        "crop1": {"x": c1[0], "y": c1[1], "w": c1[2], "h": c1[3]},
                        "crop2": {"x": c2[0], "y": c2[1], "w": c2[2], "h": c2[3]},
                        "t_switch": t_sw,
                    }
                }
                print(f"🎯 Using Dynamic Facecam Crop: {split_crops['dynamic_facecam']}")
            else:
                coords = [int(v.strip()) for v in args.facecam_crop.split(",")]
                split_crops = {
                    "facecam_crop": {"x": coords[0], "y": coords[1], "w": coords[2], "h": coords[3]},
                    "gameplay_crop": {"x": 0, "y": 0, "w": 1920, "h": 1080}
                }
                print(f"🎯 Using Manual Facecam Crop: {split_crops['facecam_crop']}")
        else:
            # Check if detect_facecam can be run
            from detect_facecam import detect_streamer_facecam
            print("\n🔍 Running OpenCV Facecam & Streamer Tracking...")
            split_crops = detect_streamer_facecam(source_file, num_samples=12)

    # Check for highlights metadata or manual arguments
    highlights_file = CAPTIONS_DIR / f"{video_id}_highlights.json"
    clips_to_render = []

    if args.start is not None and args.duration is not None:
        clips_to_render.append({
            "clip_number": 1,
            "start": args.start,
            "duration": args.duration,
            "hook_title": args.hook or "CRAZY REACTION",
            "hook_text": args.hook or "CRAZY REACTION"
        })
    elif highlights_file.exists():
        with open(highlights_file) as f:
            highlights = json.load(f)
        for h in highlights:
            clips_to_render.append({
                "clip_number": h.get("clip_number", 1),
                "start": float(h.get("start", 0)),
                "duration": float(h.get("duration", 35)),
                "hook_title": args.hook or h.get("hook_title", "CRAZY REACTION"),
                "hook_text": args.hook or h.get("hook_title", "CRAZY REACTION")
            })
    else:
        clips_to_render.append({
            "clip_number": 1,
            "start": 0.0,
            "duration": 40.0,
            "hook_title": args.hook or "CRAZY REACTION",
            "hook_text": args.hook or "CRAZY REACTION"
        })

    print(f"\n🎨 Processing {len(clips_to_render)} reaction clips for ID: {video_id}")
    print(f"   Creator Name: {args.creator} | Layout: {args.layout.upper()}")

    rendered_files = []
    for c in clips_to_render:
        clip_num = c["clip_number"]
        hook_str = c["hook_title"]

        # Generate custom overlay PNG for this clip
        overlay_png = ASSETS_DIR / f"header_overlay_{video_id}_clip{clip_num:02d}_{args.layout}.png"
        pill_suffix = args.credit_suffix or ("GTA 6 REACTION" if "gta" in video_id.lower() or "gta" in (hook_str or "").lower() else "GAMEPLAY REACTION")
        create_header_overlay(
            creator_name=args.creator,
            hook_text=hook_str,
            output_png=overlay_png,
            glow_color="#FF1A1A",
            layout=args.layout,
            credit_suffix=pill_suffix,
        )

        out_name = f"{video_id}_clip{clip_num:02d}_{args.layout}_reel.mp4"
        out_mp4 = OUTPUT_DIR / out_name
        ok = render_reel_video(
            source_video=source_file,
            start_sec=c["start"],
            duration=c["duration"],
            overlay_png=overlay_png,
            output_mp4=out_mp4,
            layout=args.layout,
            ass_path=ass_path,
            split_crops=split_crops,
            enable_outro=not args.no_outro,
            outro_question=args.outro_question,
            meme_insert=args.meme_insert,
            meme_at=args.meme_at,
            gp_crop_x=args.gp_crop_x,
        )
        if ok:
            rendered_files.append(out_mp4)

    print(f"\n{'='*55}")
    print(f"🎉 Successfully produced {len(rendered_files)} vertical reaction reels!")
    for rf in rendered_files:
        print(f"   ▶ {rf}")
    print(f"{'='*55}\n")

if __name__ == "__main__":
    main()
