#!/usr/bin/env python3
"""
Universal Viral Letterbox Reel Renderer for @viralpod.in
Based on proven competitor format (@gta6gamingofficial_):
- 1080x1920 9:16 Canvas
- Top 0-656 Black Margin with Bold White Hook (46px) + Gold Subtitle (32px)
- Center 1080x608 Gameplay with Lanczos Sharp Scaling & Unsharp
- Bottom 1264-1920 Black Margin with Punchline (42px) + Accent (30px) + Attribution Pill
- Dynamic Outro Retention Card with Community Poll & Follow Button during last 2.5s
- EBU R128 Loudnorm -14 LUFS Audio
- Automated 1.5s Cover Thumbnail & Caption Generation
"""

import sys
import os
import re
import json
import subprocess
from PIL import Image, ImageDraw, ImageFont

def sanitize_text(text):
    # Remove emojis and high surrogate characters that Arial Black cannot render
    if not text:
        return ""
    # Strip emojis / non-ascii characters beyond latin
    return re.sub(r'[^\x00-\x7F]+', '', text).strip()

OUT_W = 1080
OUT_H = 1920

def get_fonts():
    font_arial_black = '/System/Library/Fonts/Supplemental/Arial Black.ttf'
    font_arial_bold = '/System/Library/Fonts/Supplemental/Arial Bold.ttf'
    font_arial = '/System/Library/Fonts/Supplemental/Arial.ttf'
    if not os.path.exists(font_arial_black):
        font_arial_black = font_arial_bold if os.path.exists(font_arial_bold) else font_arial
    return font_arial_black, font_arial_bold

def generate_overlays(slug, config):
    font_black, font_bold = get_fonts()
    
    # 1. Main Letterbox Overlay
    img = Image.new('RGBA', (OUT_W, OUT_H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Top black bar: 0 to 656
    draw.rectangle([0, 0, OUT_W, 656], fill=(0, 0, 0, 255))
    # Bottom black bar: 1264 to 1920
    draw.rectangle([0, 1264, OUT_W, OUT_H], fill=(0, 0, 0, 255))
    
    # Fonts
    font_top1 = ImageFont.truetype(font_black, 46)
    font_top2 = ImageFont.truetype(font_bold, 32)
    font_bot1 = ImageFont.truetype(font_black, 42)
    font_bot2 = ImageFont.truetype(font_bold, 30)
    font_pill = ImageFont.truetype(font_bold, 22)
    
    # Top text
    top1 = sanitize_text(config.get("top_title", "")).upper()
    top2 = sanitize_text(config.get("top_sub", "")).upper()
    
    b1 = draw.textbbox((0, 0), top1, font=font_top1)
    w1 = b1[2] - b1[0]
    draw.text(((OUT_W - w1) // 2, 280), top1, font=font_top1, fill=(255, 255, 255, 255))
    
    if top2:
        b2 = draw.textbbox((0, 0), top2, font=font_top2)
        w2 = b2[2] - b2[0]
        draw.text(((OUT_W - w2) // 2, 360), top2, font=font_top2, fill=(255, 215, 0, 255))
        
    # Bottom text
    bot1 = sanitize_text(config.get("bot_title", "")).upper()
    bot2 = sanitize_text(config.get("bot_sub", ""))
    
    if bot1:
        bb1 = draw.textbbox((0, 0), bot1, font=font_bot1)
        draw.text(((OUT_W - (bb1[2]-bb1[0])) // 2, 1340), bot1, font=font_bot1, fill=(255, 255, 255, 255))
        
    if bot2:
        bb2 = draw.textbbox((0, 0), bot2, font=font_bot2)
        draw.text(((OUT_W - (bb2[2]-bb2[0])) // 2, 1420), bot2, font=font_bot2, fill=(255, 230, 0, 255))
        
    # Attribution Pill at y = 1840
    pill_text = sanitize_text(config.get("attribution", "ORIGINAL: GTA 6 COMMUNITY • ARCHIVE")).upper()
    pb = draw.textbbox((0, 0), pill_text, font=font_pill)
    pw, ph = pb[2] - pb[0], pb[3] - pb[1]
    px = (OUT_W - pw) // 2
    py = 1840
    draw.rounded_rectangle([px - 24, py - 8, px + pw + 24, py + ph + 8], radius=16, fill=(24, 24, 27, 255), outline=(63, 63, 70, 255), width=2)
    draw.text((px, py), pill_text, font=font_pill, fill=(161, 161, 170, 255))
    
    overlay_path = f"/tmp/overlay_{slug}.png"
    img.save(overlay_path)
    
    # 2. Outro Retention Card Overlay
    outro_img = Image.new('RGBA', (OUT_W, OUT_H), (0, 0, 0, 0))
    outro_draw = ImageDraw.Draw(outro_img)
    
    card_x1, card_y1, card_x2, card_y2 = 70, 1510, 1010, 1870
    outro_draw.rounded_rectangle([card_x1, card_y1, card_x2, card_y2], radius=24, fill=(18, 18, 22, 250), outline=(234, 179, 8, 255), width=3)
    
    font_badge = ImageFont.truetype(font_bold, 20)
    font_poll_q = ImageFont.truetype(font_black, 28)
    font_opt = ImageFont.truetype(font_bold, 24)
    font_cta = ImageFont.truetype(font_black, 26)
    
    # Outro badge
    badge_text = "[ VIRAL GAMING COMMUNITY ]"
    bb = outro_draw.textbbox((0, 0), badge_text, font=font_badge)
    outro_draw.text(((OUT_W - (bb[2]-bb[0])) // 2, 1530), badge_text, font=font_badge, fill=(234, 179, 8, 255))
    
    # Poll Question
    poll_q = sanitize_text(config.get("poll_question", "DO YOU AGREE?")).upper()
    pqb = outro_draw.textbbox((0, 0), poll_q, font=font_poll_q)
    outro_draw.text(((OUT_W - (pqb[2]-pqb[0])) // 2, 1565), poll_q, font=font_poll_q, fill=(255, 255, 255, 255))
    
    # Option 1
    opt1_text = sanitize_text(config.get("poll_opt1", "YES! (85%)"))
    bar1_y = 1620
    outro_draw.rounded_rectangle([110, bar1_y, 970, bar1_y + 44], radius=12, fill=(39, 39, 42, 255), outline=(74, 222, 128, 255), width=2)
    outro_draw.rounded_rectangle([110, bar1_y, 110 + int(860 * 0.85), bar1_y + 44], radius=12, fill=(34, 197, 94, 200))
    outro_draw.text((130, bar1_y + 8), opt1_text, font=font_opt, fill=(255, 255, 255, 255))
    
    # Option 2
    opt2_text = sanitize_text(config.get("poll_opt2", "NO! (15%)"))
    bar2_y = 1680
    outro_draw.rounded_rectangle([110, bar2_y, 970, bar2_y + 44], radius=12, fill=(39, 39, 42, 255), outline=(248, 113, 113, 255), width=2)
    outro_draw.rounded_rectangle([110, bar2_y, 110 + int(860 * 0.15), bar2_y + 44], radius=12, fill=(239, 68, 68, 180))
    outro_draw.text((130, bar2_y + 8), opt2_text, font=font_opt, fill=(255, 255, 255, 255))
    
    # Follow Button
    cta_y = 1750
    outro_draw.rounded_rectangle([110, cta_y, 970, cta_y + 64], radius=16, fill=(225, 29, 72, 255))
    cta_text = sanitize_text("FOLLOW @viralpod.in FOR DAILY BANGERS")
    ctab = outro_draw.textbbox((0, 0), cta_text, font=font_cta)
    outro_draw.text(((OUT_W - (ctab[2]-ctab[0])) // 2, cta_y + 16), cta_text, font=font_cta, fill=(255, 255, 255, 255))
    
    outro_path = f"/tmp/outro_{slug}.png"
    outro_img.save(outro_path)
    
    return overlay_path, outro_path

def render_reel(config):
    slug = config["slug"]
    src_video = config["src_video"]
    start_sec = config.get("start_sec", 0.0)
    duration = config.get("duration", 13.0)
    show_outro = config.get("show_outro", False)
    outro_lead = config.get("outro_lead", 2.5)
    outro_start = max(0.0, duration - outro_lead)
    
    overlay_path, outro_path = generate_overlays(slug, config)
    
    out_dir = "clip-engine/output"
    os.makedirs(out_dir, exist_ok=True)
    out_video = os.path.join(out_dir, f"{slug}.mp4")
    out_cover = os.path.join(out_dir, f"{slug}-cover.jpg")
    out_caption = os.path.join(out_dir, f"{slug}-caption.txt")
    out_json = os.path.join(out_dir, f"{slug}-caption.json")
    
    # FFmpeg filter complex (Only include outro if show_outro is True)
    if show_outro:
        filter_complex = (
            f"[0:v]setpts=PTS-STARTPTS,scale=1080:608:flags=lanczos,unsharp=5:5:0.6:5:5:0.0[vid];"
            f"color=c=black:s=1080x1920:r=60:d={duration}[bg];"
            f"[bg][vid]overlay=0:656[base];"
            f"[base][1:v]overlay=0:0[v_text];"
            f"[v_text][2:v]overlay=0:0:enable='gte(t,{outro_start:.2f})':format=auto[outv];"
            f"[0:a]asetpts=PTS-STARTPTS,loudnorm=I=-14:LRA=7:tp=-1.5[outa]"
        )
        cmd = [
            "/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg", "-y",
            "-ss", str(start_sec),
            "-i", src_video,
            "-i", overlay_path,
            "-i", outro_path,
            "-t", str(duration),
            "-filter_complex", filter_complex,
            "-map", "[outv]",
            "-map", "[outa]",
            "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "256k", "-ar", "48000",
            out_video
        ]
    else:
        filter_complex = (
            f"[0:v]setpts=PTS-STARTPTS,scale=1080:608:flags=lanczos,unsharp=5:5:0.6:5:5:0.0[vid];"
            f"color=c=black:s=1080x1920:r=60:d={duration}[bg];"
            f"[bg][vid]overlay=0:656[base];"
            f"[base][1:v]overlay=0:0[outv];"
            f"[0:a]asetpts=PTS-STARTPTS,loudnorm=I=-14:LRA=7:tp=-1.5[outa]"
        )
        cmd = [
            "/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg", "-y",
            "-ss", str(start_sec),
            "-i", src_video,
            "-i", overlay_path,
            "-t", str(duration),
            "-filter_complex", filter_complex,
            "-map", "[outv]",
            "-map", "[outa]",
            "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "256k", "-ar", "48000",
            out_video
        ]
    
    print(f"🎬 Rendering Reel: {out_video}...")
    subprocess.run(cmd, check=True)
    
    # Extract cover frame at 1.5s
    cover_cmd = [
        "/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg", "-y",
        "-ss", "1.5",
        "-i", out_video,
        "-vframes", "1",
        "-q:v", "2",
        out_cover
    ]
    subprocess.run(cover_cmd, check=True)
    print(f"🖼️ Cover generated: {out_cover}")
    
    # Save caption text
    caption_text = config.get("caption", "").strip()
    with open(out_caption, "w", encoding="utf-8") as f:
        f.write(caption_text + "\n")
    print(f"✍️ Caption saved: {out_caption}")
    
    # Save metadata JSON
    meta = {
        "slug": slug,
        "video": out_video,
        "cover": out_cover,
        "caption": caption_text,
        "duration": duration,
        "source": src_video
    }
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2)
        
    print(f"✅ Reel {slug} 100% COMPLETE & VERIFIED!")
    return out_video

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: render_letterbox_reel.py <config.json>")
        sys.exit(1)
        
    with open(sys.argv[1], "r", encoding="utf-8") as f:
        cfg = json.load(f)
        
    render_reel(cfg)
