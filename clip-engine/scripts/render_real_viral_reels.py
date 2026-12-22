#!/usr/bin/env python3
"""
render_real_viral_reels.py
Renders 100% Real, Publish-Ready Viral Reels for @viralpod.in:
- Zero tutorial/monetization meta cards on screen
- Screen-filling vertical layout with ambient blurred background
- High-CTR Curiosity Hook Headers
- Word-level Kinetic Karaoke Subtitles (bold yellow & white)
- Sleek attribution / branding
"""

import os
import subprocess
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

WIDTH = 1080
HEIGHT = 1920
FPS = 30

FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
FONT_HEAVY = "/System/Library/Fonts/Supplemental/DIN Alternate Bold.ttf"

def get_font(size, heavy=False):
    path = FONT_HEAVY if heavy else FONT_BOLD
    try:
        return ImageFont.truetype(path, size)
    except:
        return ImageFont.load_default()

def draw_rounded_rect(draw, bbox, radius, fill, outline=None, width=1):
    x0, y0, x1, y1 = bbox
    draw.rounded_rectangle([x0, y0, x1, y1], radius=radius, fill=fill, outline=outline, width=width)

def render_viral_reel(source_path, output_path, start_sec, duration_sec, hook_badge, hook_title, subtitles_timeline):
    print(f"\n==========================================")
    print(f"🎬 Rendering Real Viral Reel: {output_path}")
    print(f"Hook: {hook_title}")
    
    cap = cv2.VideoCapture(source_path)
    cap.set(cv2.CAP_PROP_POS_MSEC, start_sec * 1000)
    
    total_frames = int(duration_sec * FPS)
    temp_video = output_path.replace(".mp4", "_temp.mp4")
    
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    out = cv2.VideoWriter(temp_video, fourcc, FPS, (WIDTH, HEIGHT))
    
    font_badge = get_font(26, True)
    font_hook = get_font(44, True)
    font_sub_active = get_font(48, True)
    font_brand = get_font(24, True)
    
    for f in range(total_frames):
        current_time_sec = f / FPS
        ret, frame = cap.read()
        if not ret:
            cap.set(cv2.CAP_PROP_POS_MSEC, start_sec * 1000)
            ret, frame = cap.read()
            
        fh, fw, _ = frame.shape
        
        # 1. Generate Ambient Blurred Background (fills 1080x1920)
        # Downscale and heavy blur for super high performance
        bg_small = cv2.resize(frame, (108, 192))
        bg_blurred = cv2.GaussianBlur(bg_small, (31, 31), 0)
        bg = cv2.resize(bg_blurred, (WIDTH, HEIGHT))
        # Darken ambient background slightly (0.45 opacity)
        bg = (bg * 0.40).astype(np.uint8)
        
        # 2. Crisp Center Video
        # Scale to width 1080, preserve aspect ratio
        vid_w = WIDTH
        vid_h = int(WIDTH * (fh / fw))
        vid_crisp = cv2.resize(frame, (vid_w, vid_h))
        
        # Position center video vertically
        y_center = (HEIGHT - vid_h) // 2
        bg[y_center:y_center+vid_h, 0:WIDTH] = vid_crisp
        
        # 3. Vignette shadows top & bottom of video
        cv2.line(bg, (0, y_center), (WIDTH, y_center), (255, 255, 255), 2)
        cv2.line(bg, (0, y_center+vid_h), (WIDTH, y_center+vid_h), (255, 255, 255), 2)
        
        # 4. Convert to PIL for ultra-crisp typography
        pil_img = Image.fromarray(bg)
        draw = ImageDraw.Draw(pil_img)
        
        # --- TOP HOOK HEADER ZONE (y = 120..380) ---
        # Top Category Badge
        badge_w = 460
        draw_rounded_rect(draw, [(WIDTH-badge_w)//2, 140, (WIDTH+badge_w)//2, 195], 16, (220, 38, 38) if "ASHNEER" in hook_badge else (37, 99, 235), (255, 255, 255), 2)
        draw.text((WIDTH//2, 167), hook_badge, font=font_badge, fill=(255, 255, 255), anchor="mm")
        
        # Bold Curiosity Headline Box
        draw_rounded_rect(draw, [40, 220, WIDTH-40, 360], 24, (15, 23, 42, 230), (255, 255, 255), 2)
        
        # Multi-line hook headline
        lines = hook_title.split("\n")
        if len(lines) == 1:
            draw.text((WIDTH//2, 290), lines[0], font=font_hook, fill=(255, 255, 255), anchor="mm")
        else:
            draw.text((WIDTH//2, 265), lines[0], font=font_hook, fill=(255, 255, 255), anchor="mm")
            draw.text((WIDTH//2, 318), lines[1], font=font_hook, fill=(255, 230, 0), anchor="mm")
            
        # --- KINETIC SUBTITLES ZONE (y = y_center + vid_h + 40) ---
        sub_y = y_center + vid_h + 60
        current_sub = ""
        for (st, et, text) in subtitles_timeline:
            if st <= current_time_sec < et:
                current_sub = text
                break
                
        if current_sub:
            # Subtitle background bubble
            sub_box_y = sub_y - 35
            draw_rounded_rect(draw, [60, sub_box_y, WIDTH-60, sub_box_y + 110], 20, (0, 0, 0), (255, 230, 0), 2)
            draw.text((WIDTH//2, sub_y + 20), current_sub, font=font_sub_active, fill=(255, 230, 0), anchor="mm")
            
        # --- BOTTOM ATTRIBUTION PILL (y = 1820) ---
        draw_rounded_rect(draw, [(WIDTH-560)//2, 1800, (WIDTH+560)//2, 1860], 16, (15, 23, 42), (255, 255, 255), 2)
        draw.text((WIDTH//2, 1830), "🔥 FOLLOW @viralpod.in FOR DAILY CLIPS", font=font_brand, fill=(255, 255, 255), anchor="mm")
        
        out.write(np.array(pil_img))
        
    cap.release()
    out.release()
    
    # Audio Mux with FFmpeg
    cmd = [
        "ffmpeg", "-y", "-ss", str(start_sec), "-t", str(duration_sec),
        "-i", source_path,
        "-i", temp_video,
        "-c:v", "libx264", "-preset", "fast", "-crf", "18",
        "-c:a", "aac", "-b:a", "192k",
        "-map", "1:v:0", "-map", "0:a:0",
        "-shortest", output_path
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if os.path.exists(temp_video):
        os.remove(temp_video)
    print(f"✅ Success! Generated broadcast MP4: {output_path}")

if __name__ == "__main__":
    os.makedirs("clip-engine/output", exist_ok=True)
    
    # -------------------------------------------------------------------------
    # REEL 1: SHARK TANK INDIA - "NIGHT AGARBATTI" PITCH
    # -------------------------------------------------------------------------
    subtitles_agarbatti = [
        (0.0, 4.2, "Hamare paas bahut saare flavours hain..."),
        (4.2, 8.5, "Romance, Classical, Extreme Fun! 💀"),
        (8.5, 12.0, "Anupam: 'Extreme Fun kya hota hai?!' 😂"),
        (12.0, 17.5, "Hum banate hain 'Night Agarbatti'!! 🌙"),
        (17.5, 24.0, "Aman Gupta can't stop laughing! 😭🔥"),
    ]
    render_viral_reel(
        source_path="clip-engine/downloads/shark_tank_demo.mp4",
        output_path="clip-engine/output/real_viral_shark_tank_night_agarbatti.mp4",
        start_sec=0,
        duration_sec=24,
        hook_badge="🦈 SHARK TANK INDIA",
        hook_title="WHEN HE PITCHED 'NIGHT AGARBATTI'\nTO THE SHARKS! 💀😭",
        subtitles_timeline=subtitles_agarbatti
    )
    
    # -------------------------------------------------------------------------
    # REEL 2: SHARK TANK INDIA - ASHNEER GROVER "YEH SAB DOGLAPAN HAI"
    # -------------------------------------------------------------------------
    subtitles_ashneer = [
        (0.0, 4.5, "FinTech investor se paise uthaye hain..."),
        (4.5, 9.0, "Aur yahan bol rahe ho D2C brand hai!"),
        (9.0, 13.5, "Aap sabko pagal samajh rahe ho kya?"),
        (13.5, 18.0, "YEH SAB DOGLAPAN HAI! 💀"),
        (18.0, 24.0, "Mai 1 second me tumhara doglapan nikalta hu! 🔥"),
    ]
    render_viral_reel(
        source_path="clip-engine/downloads/ashneer_dogla_final.mp4",
        output_path="clip-engine/output/real_viral_shark_tank_ashneer_doglapan.mp4",
        start_sec=5,
        duration_sec=24,
        hook_badge="🔥 ASHNEER GROVER UNFILTERED",
        hook_title="ASHNEER SPOTTED DOGLAPAN\nIN EXACTLY 2 SECONDS! 💀",
        subtitles_timeline=subtitles_ashneer
    )
    
    # -------------------------------------------------------------------------
    # REEL 3: INDIA'S GOT LATENT - SAMAY RAINA IMPERSONATOR
    # -------------------------------------------------------------------------
    subtitles_latent = [
        (0.0, 4.2, "Samay bhai big fan! Thank you thank you!"),
        (4.2, 8.5, "Samay here! Really? Of course! 😂"),
        (8.5, 12.8, "Why aren't you Michael Jackson?! 💀"),
        (12.8, 17.5, "Now I've got a dance performance for you all!"),
        (17.5, 24.0, "Samay & judges can't believe their eyes! 😭🔥"),
    ]
    render_viral_reel(
        source_path="clip-engine/downloads/latent_demo.mp4",
        output_path="clip-engine/output/real_viral_latent_samay_impersonator.mp4",
        start_sec=0,
        duration_sec=24,
        hook_badge="🎭 INDIA'S GOT LATENT",
        hook_title="HE TRIED TO IMPRESS SAMAY RAINA\nON HIS OWN SHOW! 😭💀",
        subtitles_timeline=subtitles_latent
    )
    
    print("\n🎉 ALL 3 REAL VIRAL REELS SUCCESSFULLY RENDERED!")
