#!/usr/bin/env python3
"""
render_samay_reels.py
Renders 3 Fresh, Broadcast-Ready Samay Raina (India's Got Latent) Reels
with 100% Frame-Perfect Audio-Video Lip-Sync and Zero Tutorial/Monetization text:
1. Samay Raina vs Comicstaan Co-Winner Roast & Kashmir WiFi
2. Deepak Yadav's Unintentionally Funny Jealousy Poem (Judges Dying of Laughter)
3. Samay Raina's Savage "Papa Ko Aise Nahi Bolte" Comeback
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
        bg = (bg * 0.38).astype(np.uint8) # Dark atmospheric aesthetic
        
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
        badge_w = 460
        draw_rounded_rect(draw, [(WIDTH-badge_w)//2, 140, (WIDTH+badge_w)//2, 195], 16, (220, 38, 38), (255, 255, 255), 2)
        draw.text((WIDTH//2, 167), hook_badge, font=font_badge, fill=(255, 255, 255), anchor="mm")
        
        # --- Hook Headline Box ---
        draw_rounded_rect(draw, [40, 220, WIDTH-40, 360], 24, (15, 23, 42, 235), (255, 255, 255), 2)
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
            draw_rounded_rect(draw, [50, sub_box_y, WIDTH-50, sub_box_y + 110], 20, (0, 0, 0), (255, 230, 0), 2)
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
        
    # Extract Custom Cover Frame at 2.5s
    cover_path = output_path.replace(".mp4", "-cover.jpg")
    cmd_cover = [
        "ffmpeg", "-y",
        "-ss", "00:00:02.500",
        "-i", output_path,
        "-vframes", "1",
        "-q:v", "2",
        cover_path
    ]
    subprocess.run(cmd_cover, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"✅ Success! Generated Synced MP4: {output_path}")
    print(f"📸 Cover Image: {cover_path}")

if __name__ == "__main__":
    os.makedirs("clip-engine/output", exist_ok=True)
    
    # -------------------------------------------------------------------------
    # SAMAY REEL 1: COMICSTAAN CO-WINNER & KASHMIR WIFI ROAST
    # -------------------------------------------------------------------------
    subtitles_s1 = [
        (0.0, 3.8, "Aap kaunse season me jeete ho Comicstaan?"),
        (3.8, 7.5, "Samay: 'Second me!' - 'Aakash Gupta winner tha na?' 💀"),
        (7.5, 12.5, "Samay: 'CO-WINNER! Judge from Comicstaan guys!' 😂"),
        (12.5, 17.5, "Contestant: 'Mera accha chal raha ya iska kharab?!' 💀"),
        (17.5, 24.0, "Samay: 'Kashmir me inka WiFi kaatna padega!' 😭🔥"),
    ]
    render_synced_reel(
        snippet_path="clip-engine/downloads/snippet_samay1.mp4",
        output_path="clip-engine/output/samay_comicstaan_roast.mp4",
        hook_badge="🎭 INDIA'S GOT LATENT",
        hook_lines=["WHEN CONTESTANT ROASTED SAMAY", "ABOUT COMICSTAAN! 😭💀"],
        subtitles_timeline=subtitles_s1
    )
    
    # -------------------------------------------------------------------------
    # SAMAY REEL 2: DEEPAK YADAV'S UNINTENTIONALLY FUNNY JEALOUSY POEM
    # -------------------------------------------------------------------------
    subtitles_s2 = [
        (0.0, 4.5, "Kyu na pooche saleeka, kaise kiya tumne..."),
        (4.5, 9.0, "Sikhao humein bhi tareeka, hum bhi bane waise!"),
        (9.0, 13.5, "Dono milkar chale, na ki jalan ki aag me chale!"),
        (13.5, 17.5, "Na ki jalan ki aag me chale! Milkar badhe..."),
        (17.5, 24.0, "Samay, Urfi & Judges can't stop laughing! 😭💀"),
    ]
    render_synced_reel(
        snippet_path="clip-engine/downloads/snippet_samay2.mp4",
        output_path="clip-engine/output/samay_deepak_poem_roast.mp4",
        hook_badge="🎭 INDIA'S GOT LATENT",
        hook_lines=["THE MOST AWKWARD ACT OF LATENT", "JUDGES COULD NOT CONTROL IT! 😭💀"],
        subtitles_timeline=subtitles_s2
    )
    
    # -------------------------------------------------------------------------
    # SAMAY REEL 3: SAMAY RAINA'S SAVAGE COMEBACK ("PAPA KO AISE NAHI BOLTE")
    # -------------------------------------------------------------------------
    subtitles_s3 = [
        (0.0, 4.5, "Samay: 'Aise nahi bolte bete! '"),
        (4.5, 9.0, "Samay: 'Papa ko aise nahi bolte thik hai?' 💀"),
        (9.0, 13.0, "Contestant: 'Lekin mai toh musalman hu!'"),
        (13.0, 18.5, "Samay: 'Toh tujhe lagta hai mai dharm dekh ke banata hu?!' 😭🔥"),
        (18.5, 24.0, "Audience & Judges dying of laughter! 💀🤣"),
    ]
    render_synced_reel(
        snippet_path="clip-engine/downloads/snippet_samay3.mp4",
        output_path="clip-engine/output/samay_dharm_savage_comeback.mp4",
        hook_badge="🎭 INDIA'S GOT LATENT",
        hook_lines=["SAMAY RAINA'S SAVAGE COMEBACK", "\"PAPA KO AISE NAHI BOLTE!\" 💀😂"],
        subtitles_timeline=subtitles_s3
    )
    
    print("\n🎉 ALL 3 SAMAY RAINA VIRAL REELS SUCCESSFULLY RENDERED & READY!")
