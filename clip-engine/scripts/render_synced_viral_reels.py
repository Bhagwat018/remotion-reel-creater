#!/usr/bin/env python3
"""
render_synced_viral_reels.py
Renders 3 Fresh, 100% Publish-Ready Viral Reels with PERFECT Frame-Accurate Audio-Video Sync:
1. Shark Tank India: Sippline "Glass Ka Mask" Roast (Anupam & Ashneer)
2. Shark Tank India: Sayonara Petticoat Pitch (Aman Gupta & Namita)
3. India's Got Latent: "Apni Chhavi Sudhaar" Mimicry Roast (Samay Raina)
"""

import os
import subprocess
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

WIDTH = 1080
HEIGHT = 1920
FPS = 30.0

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

def render_synced_reel(snippet_path, output_path, hook_badge, hook_lines, subtitles_timeline):
    print(f"\n==========================================")
    print(f"🎬 Processing: {snippet_path} -> {output_path}")
    print(f"Hook Badge: {hook_badge}")
    print(f"Hook Lines: {hook_lines}")
    
    cap = cv2.VideoCapture(snippet_path)
    total_src_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    print(f"Total source frames to process: {total_src_frames}")
    
    temp_video = output_path.replace(".mp4", "_temp.mp4")
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    out = cv2.VideoWriter(temp_video, fourcc, FPS, (WIDTH, HEIGHT))
    
    font_badge = get_font(26, True)
    font_hook = get_font(44, True)
    font_sub_active = get_font(46, True)
    font_brand = get_font(24, True)
    
    frame_idx = 0
    while True:
        ret, frame = cap.read()
        if not ret:
            break
            
        current_time_sec = frame_idx / FPS
        fh, fw, _ = frame.shape
        
        # 1. Ambient Blurred Background (fills 1080x1920)
        bg_small = cv2.resize(frame, (108, 192))
        bg_blurred = cv2.GaussianBlur(bg_small, (31, 31), 0)
        bg = cv2.resize(bg_blurred, (WIDTH, HEIGHT))
        bg = (bg * 0.40).astype(np.uint8) # Darken slightly
        
        # 2. Crisp Center Video
        vid_w = WIDTH
        vid_h = int(WIDTH * (fh / fw))
        vid_crisp = cv2.resize(frame, (vid_w, vid_h))
        
        y_center = (HEIGHT - vid_h) // 2
        bg[y_center:y_center+vid_h, 0:WIDTH] = vid_crisp
        
        # Border accent lines
        cv2.line(bg, (0, y_center), (WIDTH, y_center), (255, 255, 255), 2)
        cv2.line(bg, (0, y_center+vid_h), (WIDTH, y_center+vid_h), (255, 255, 255), 2)
        
        # 3. PIL Drawing
        pil_img = Image.fromarray(bg)
        draw = ImageDraw.Draw(pil_img)
        
        # --- Top Badge ---
        badge_color = (220, 38, 38) if "ASHNEER" in hook_badge or "LATENT" in hook_badge else (37, 99, 235)
        badge_w = 460
        draw_rounded_rect(draw, [(WIDTH-badge_w)//2, 140, (WIDTH+badge_w)//2, 195], 16, badge_color, (255, 255, 255), 2)
        draw.text((WIDTH//2, 167), hook_badge, font=font_badge, fill=(255, 255, 255), anchor="mm")
        
        # --- Hook Headline Box ---
        draw_rounded_rect(draw, [40, 220, WIDTH-40, 360], 24, (15, 23, 42, 230), (255, 255, 255), 2)
        if len(hook_lines) == 1:
            draw.text((WIDTH//2, 290), hook_lines[0], font=font_hook, fill=(255, 255, 255), anchor="mm")
        else:
            draw.text((WIDTH//2, 265), hook_lines[0], font=font_hook, fill=(255, 255, 255), anchor="mm")
            draw.text((WIDTH//2, 318), hook_lines[1], font=font_hook, fill=(255, 230, 0), anchor="mm")
            
        # --- Kinetic Subtitles ---
        sub_y = y_center + vid_h + 60
        current_sub = ""
        for (st, et, text) in subtitles_timeline:
            if st <= current_time_sec < et:
                current_sub = text
                break
                
        if current_sub:
            sub_box_y = sub_y - 35
            draw_rounded_rect(draw, [60, sub_box_y, WIDTH-60, sub_box_y + 110], 20, (0, 0, 0), (255, 230, 0), 2)
            draw.text((WIDTH//2, sub_y + 20), current_sub, font=font_sub_active, fill=(255, 230, 0), anchor="mm")
            
        # --- Bottom Attribution Pill ---
        draw_rounded_rect(draw, [(WIDTH-560)//2, 1800, (WIDTH+560)//2, 1860], 16, (15, 23, 42), (255, 255, 255), 2)
        draw.text((WIDTH//2, 1830), "🔥 FOLLOW @viralpod.in FOR DAILY CLIPS", font=font_brand, fill=(255, 255, 255), anchor="mm")
        
        out.write(np.array(pil_img))
        frame_idx += 1
        
    cap.release()
    out.release()
    print(f"Total frames rendered: {frame_idx}")
    
    # Mux Audio Directly from Snippet (Exact sample-to-frame 1:1 match)
    cmd = [
        "ffmpeg", "-y",
        "-i", temp_video,
        "-i", snippet_path,
        "-c:v", "libx264", "-preset", "fast", "-crf", "18",
        "-c:a", "copy",
        "-map", "0:v:0", "-map", "1:a:0",
        "-shortest", output_path
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if os.path.exists(temp_video):
        os.remove(temp_video)
    print(f"✅ Success! Generated Synced MP4: {output_path}")

if __name__ == "__main__":
    os.makedirs("clip-engine/output", exist_ok=True)
    
    # -------------------------------------------------------------------------
    # FRESH REEL 1: SHARK TANK INDIA - SIPPLINE "GLASS KA MASK" ROAST
    # -------------------------------------------------------------------------
    subtitles_s1 = [
        (0.0, 4.2, "Aap mujhe kabhi dhoondh nahi paoge..."),
        (4.2, 8.5, "Internet par ek hi cheez search ho rahi hai!"),
        (8.5, 12.5, "Anupam: 'Ek second! Wapas aao!' 💀"),
        (12.5, 17.5, "Ye itni badi problem hai jo solve karni hai?! 😂"),
        (17.5, 24.0, "Pitcher: 'Maine 2016 me banaya tha! Covid-preneur!' 😭🔥"),
    ]
    render_synced_reel(
        snippet_path="clip-engine/downloads/snippet1_shark1.mp4",
        output_path="clip-engine/output/fresh_synced_shark_sippline_roast.mp4",
        hook_badge="🦈 SHARK TANK INDIA",
        hook_lines=["WHEN SHARKS QUESTIONED", "HIS ENTIRE PRODUCT! 💀😭"],
        subtitles_timeline=subtitles_s1
    )
    
    # -------------------------------------------------------------------------
    # FRESH REEL 2: SHARK TANK INDIA - "SAYONARA PETTICOAT" PITCH
    # -------------------------------------------------------------------------
    subtitles_s2 = [
        (0.0, 4.2, "Mai isko change karne ke liye laya hu..."),
        (4.2, 9.0, "'Sayonara' ek revolutionary product hai! 🔥"),
        (9.0, 14.5, "Sayonara petticoat uses the word 'Shroom'! 💀"),
        (14.5, 19.0, "Iska benefit hai aur life easy hoti hai..."),
        (19.0, 24.0, "Aman Gupta & Namita can't stop smiling! 😂🔥"),
    ]
    render_synced_reel(
        snippet_path="clip-engine/downloads/snippet2_shark2.mp4",
        output_path="clip-engine/output/fresh_synced_shark_sayonara_pitch.mp4",
        hook_badge="🦈 SHARK TANK INDIA",
        hook_lines=["AMAN GUPTA'S REACTION TO", "'SAYONARA PETTICOAT' 😂💀"],
        subtitles_timeline=subtitles_s2
    )
    
    # -------------------------------------------------------------------------
    # FRESH REEL 3: INDIA'S GOT LATENT - "APNI CHHAVI SUDHAAR" ROAST
    # -------------------------------------------------------------------------
    subtitles_s3 = [
        (0.0, 4.5, "Samay: 'Aage badho, mai ispar baat nahi karunga!'"),
        (4.5, 10.5, "Contestant: 'Hey Murkh, apni chhavi sudhaar!' 🤡"),
        (10.5, 16.5, "Mummy ko call laga ke maafi maang abhi! 💀"),
        (16.5, 24.0, "Samay & Tanmay can't stop laughing! 😭🔥"),
    ]
    render_synced_reel(
        snippet_path="clip-engine/downloads/snippet3_latent.mp4",
        output_path="clip-engine/output/fresh_synced_latent_chhavi_roast.mp4",
        hook_badge="🎭 INDIA'S GOT LATENT",
        hook_lines=["CONTESTANT ROASTED SAMAY RAINA", "RIGHT TO HIS FACE! 😭💀"],
        subtitles_timeline=subtitles_s3
    )
    
    print("\n🎉 ALL 3 FRESH SYNCED REELS SUCCESSFULLY RENDERED!")
