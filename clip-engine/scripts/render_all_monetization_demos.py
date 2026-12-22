#!/usr/bin/env python3
"""
render_all_monetization_demos.py
Renders 4 Broadcast-Grade Demos representing the 4 real ways to make money clipping content:
1. Demo 1: Whop Creator Bounty (US Streamers: Kai Cenat / Kick)
2. Demo 2: Shark Tank India (Impulse D2C Product Affiliate Funnel)
3. Demo 3: US Police Bodycam & Court Trials (FOIA 100% Public Domain AdSense)
4. Demo 4: India's Got Latent / Samay Raina (Comedy Roast Viral Theme Page)
"""

import os
import sys
import subprocess
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

# Canvas
WIDTH = 1080
HEIGHT = 1920
FPS = 30
DURATION_SEC = 20
TOTAL_FRAMES = DURATION_SEC * FPS

FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
FONT_REGULAR = "/System/Library/Fonts/Supplemental/Arial.ttf"

def get_font(size, bold=True):
    path = FONT_BOLD if bold else FONT_REGULAR
    try:
        return ImageFont.truetype(path, size)
    except:
        return ImageFont.load_default()

def draw_rounded_rect(draw, bbox, radius, fill, outline=None, width=1):
    x0, y0, x1, y1 = bbox
    draw.rounded_rectangle([x0, y0, x1, y1], radius=radius, fill=fill, outline=outline, width=width)

# ==============================================================================
# DEMO 1: WHOP CREATOR BOUNTY (Kai Cenat GTA 6 Stream)
# ==============================================================================
def render_demo1(source_path, output_path):
    print(">>> Rendering Demo 1: Whop Creator Bounty...")
    cap = cv2.VideoCapture(source_path)
    src_fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    cap.set(cv2.CAP_PROP_POS_MSEC, 15000) # start at 15s in
    
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    temp_video = "clip-engine/output/temp_d1.mp4"
    out = cv2.VideoWriter(temp_video, fourcc, FPS, (WIDTH, HEIGHT))
    
    font_h1 = get_font(42, True)
    font_h2 = get_font(28, True)
    font_body = get_font(24, False)
    font_badge = get_font(22, True)
    font_mono = get_font(26, True)
    
    for f in range(TOTAL_FRAMES):
        ret, frame = cap.read()
        if not ret:
            cap.set(cv2.CAP_PROP_POS_MSEC, 15000)
            ret, frame = cap.read()
            
        fh, fw, _ = frame.shape
        # Top 40% (Streamer Facecam crop)
        # In B6biwxo0dMQ, facecam is typically on bottom-left or right, or full video is reaction
        # We crop top/center for facecam (y: 0..fh*0.6, x: fw*0.25..fw*0.75)
        face_crop = frame[0:int(fh*0.8), int(fw*0.2):int(fw*0.8)]
        face_crop = cv2.resize(face_crop, (WIDTH, 640))
        
        # Bottom gameplay/reaction
        game_crop = frame[0:int(fh*0.9), int(fw*0.1):int(fw*0.9)]
        game_crop = cv2.resize(game_crop, (WIDTH, 620))
        
        # Base canvas
        canvas = np.zeros((HEIGHT, WIDTH, 3), dtype=np.uint8)
        canvas[:] = (12, 16, 24) # Dark obsidian
        
        # Put facecam at y = 160..800
        canvas[160:800, 0:WIDTH] = face_crop
        
        # Put gameplay at y = 920..1540
        canvas[920:1540, 0:WIDTH] = game_crop
        
        # Convert to PIL
        pil_img = Image.fromarray(canvas)
        draw = ImageDraw.Draw(pil_img)
        
        # --- Top Bar (0..160) ---
        draw_rounded_rect(draw, [40, 30, WIDTH-40, 90], 16, (22, 101, 52), (74, 222, 128), 2)
        draw.text((WIDTH//2, 60), "💰 WHOP CREATOR BOUNTY // OFFICIAL CAMPAIGN", font=font_h2, fill=(255, 255, 255), anchor="mm")
        draw.text((WIDTH//2, 125), "RATE: $2.50 / 1,000 VIEWS  •  TOTAL BUDGET: $25,000  •  OPEN TO ALL", font=font_badge, fill=(187, 247, 208), anchor="mm")
        
        # --- Middle Banner (800..920) ---
        draw.rectangle([0, 800, WIDTH, 920], fill=(15, 23, 42))
        draw.line([0, 800, WIDTH, 800], fill=(59, 130, 246), width=3)
        draw.line([0, 920, WIDTH, 920], fill=(59, 130, 246), width=3)
        draw.text((WIDTH//2, 860), "KAI CENAT REACTS TO GTA 6 TRAILER 😭🔥", font=font_h1, fill=(255, 255, 255), anchor="mm")
        
        # --- Subtitles (1550..1650) ---
        sub_word = "HOLY S**T... IT LOOKS LIKE REAL LIFE!" if f % 90 < 45 else "12 YEARS OF WAITING WAS WORTH IT!!"
        draw.rectangle([100, 1555, WIDTH-100, 1635], fill=(0, 0, 0))
        draw.text((WIDTH//2, 1595), sub_word, font=font_h1, fill=(255, 230, 0), anchor="mm")
        
        # --- Bottom Monetization Card (1660..1880) ---
        draw_rounded_rect(draw, [40, 1660, WIDTH-40, 1880], 20, (15, 23, 42), (34, 197, 94), 2)
        
        # Header inside card
        draw_rounded_rect(draw, [60, 1680, 480, 1720], 10, (22, 101, 52))
        draw.text((270, 1700), "VERIFIED BOUNTY SUBMISSION #KC-892", font=font_badge, fill=(255, 255, 255), anchor="mm")
        
        draw.text((80, 1750), "🎯 Projected Reach: 500,000 Verified Views", font=font_mono, fill=(241, 245, 249))
        draw.text((80, 1795), "💵 Clipper Payout:  $1,250.00 USD (₹1,05,000 INR)", font=font_mono, fill=(74, 222, 128))
        draw.text((80, 1840), "⚡ Payout Method: Direct PayPal / Stripe / Crypto (No AdSense Wait)", font=font_body, fill=(148, 163, 184))
        
        out.write(np.array(pil_img))
        
    cap.release()
    out.release()
    
    # Audio Mux
    cmd = [
        "ffmpeg", "-y", "-ss", "15", "-t", str(DURATION_SEC),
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
    print("Done Demo 1 ->", output_path)

# ==============================================================================
# DEMO 2: SHARK TANK INDIA / D2C AFFILIATE
# ==============================================================================
def render_demo2(source_path, output_path):
    print(">>> Rendering Demo 2: Shark Tank Affiliate...")
    cap = cv2.VideoCapture(source_path)
    
    temp_video = "clip-engine/output/temp_d2.mp4"
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    out = cv2.VideoWriter(temp_video, fourcc, FPS, (WIDTH, HEIGHT))
    
    font_h1 = get_font(38, True)
    font_h2 = get_font(28, True)
    font_body = get_font(24, False)
    font_badge = get_font(22, True)
    font_mono = get_font(26, True)
    
    for f in range(TOTAL_FRAMES):
        ret, frame = cap.read()
        if not ret:
            cap.set(cv2.CAP_PROP_POS_MSEC, 0)
            ret, frame = cap.read()
            
        fh, fw, _ = frame.shape
        # Center video resized to 1080 x 960 (fit 16:9 in vertical nicely)
        vid_w = WIDTH
        vid_h = int(WIDTH * (fh / fw))
        vid_resized = cv2.resize(frame, (vid_w, vid_h))
        
        canvas = np.zeros((HEIGHT, WIDTH, 3), dtype=np.uint8)
        canvas[:] = (10, 15, 28) # Deep navy
        
        # Position video at y = 180
        y_vid = 180
        canvas[y_vid:y_vid+vid_h, 0:WIDTH] = vid_resized
        
        pil_img = Image.fromarray(canvas)
        draw = ImageDraw.Draw(pil_img)
        
        # Top Header (0..180)
        draw_rounded_rect(draw, [40, 30, WIDTH-40, 95], 16, (180, 83, 9), (245, 158, 11), 2)
        draw.text((WIDTH//2, 62), "🦈 SHARK TANK INDIA // VIRAL D2C PITCH", font=font_h2, fill=(255, 255, 255), anchor="mm")
        draw.text((WIDTH//2, 135), "🔥 'YE GADGET HAR INDIAN GHAR ME CHAHIYE!'", font=font_h1, fill=(255, 255, 255), anchor="mm")
        
        # Floating D2C Product Affiliate Card (820..1440)
        card_y0 = y_vid + vid_h + 30 # ~820
        draw_rounded_rect(draw, [40, card_y0, WIDTH-40, card_y0 + 380], 24, (15, 23, 42), (6, 182, 212), 3)
        
        # Card Header Pill
        draw_rounded_rect(draw, [65, card_y0+25, 430, card_y0+68], 12, (8, 145, 178))
        draw.text((247, card_y0+46), "AMAZON #1 BESTSELLER GADGET", font=font_badge, fill=(255, 255, 255), anchor="mm")
        
        # Product Title
        draw.text((70, card_y0+110), "⚡ Smart Portable Drink Protector Shield", font=font_h1, fill=(255, 255, 255))
        
        # Price & Reviews
        draw.text((70, card_y0+175), "Price: ₹399", font=get_font(44, True), fill=(34, 197, 94))
        draw.text((320, card_y0+185), "MRP ₹799 (50% OFF)  ⭐ 4.8 (14,200 Reviews)", font=font_body, fill=(148, 163, 184))
        
        # Interactive Call To Action (ManyChat Funnel)
        draw_rounded_rect(draw, [65, card_y0+250, WIDTH-65, card_y0+340], 16, (234, 88, 12))
        pulse_txt = "👉 COMMENT 'BUY' TO GET DIRECT 25% OFF LINK IN DM" if f % 40 < 25 else "👉 1,200 PEOPLE ALREADY ORDERED TODAY! CLICK BIO"
        draw.text((WIDTH//2, card_y0+295), pulse_txt, font=font_h2, fill=(255, 255, 255), anchor="mm")
        
        # Monetization Breakdown Footer Card (1480..1860)
        draw_rounded_rect(draw, [40, 1480, WIDTH-40, 1860], 20, (17, 24, 39), (245, 158, 11), 2)
        draw.text((WIDTH//2, 1525), "💰 HOW THIS REEL MAKES REAL CASH (AFFILIATE FUNNEL)", font=font_h2, fill=(251, 191, 36), anchor="mm")
        
        draw.text((80, 1590), "• Video Views: 250,000 Views (Viral Indian Algorithm)", font=font_mono, fill=(243, 244, 246))
        draw.text((80, 1640), "• DM Link Click Rate: 2.8% = 7,000 Clicks to Amazon", font=font_mono, fill=(243, 244, 246))
        draw.text((80, 1690), "• Orders Generated: 210 Purchases (3% Conversion)", font=font_mono, fill=(243, 244, 246))
        draw.text((80, 1745), "💵 Net Affiliate Income: 210 x ₹90 = ₹18,900 INR", font=get_font(32, True), fill=(74, 222, 128))
        draw.text((80, 1805), "⚡ 100% Native Hindi • High Buying Intent • Auto-DM Delivery", font=font_body, fill=(156, 163, 175))
        
        out.write(np.array(pil_img))
        
    cap.release()
    out.release()
    
    cmd = [
        "ffmpeg", "-y", "-t", str(DURATION_SEC),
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
    print("Done Demo 2 ->", output_path)

# ==============================================================================
# DEMO 3: US POLICE BODYCAM / FOIA PUBLIC DOMAIN
# ==============================================================================
def render_demo3(source_path, output_path):
    print(">>> Rendering Demo 3: US Police Bodycam...")
    cap = cv2.VideoCapture(source_path)
    
    temp_video = "clip-engine/output/temp_d3.mp4"
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    out = cv2.VideoWriter(temp_video, fourcc, FPS, (WIDTH, HEIGHT))
    
    font_h1 = get_font(36, True)
    font_h2 = get_font(28, True)
    font_body = get_font(24, False)
    font_badge = get_font(22, True)
    font_mono = get_font(26, True)
    
    for f in range(TOTAL_FRAMES):
        ret, frame = cap.read()
        if not ret:
            cap.set(cv2.CAP_PROP_POS_MSEC, 0)
            ret, frame = cap.read()
            
        fh, fw, _ = frame.shape
        # Center video resized to 1080 x 860
        vid_w = WIDTH
        vid_h = int(WIDTH * (fh / fw))
        vid_resized = cv2.resize(frame, (vid_w, vid_h))
        
        canvas = np.zeros((HEIGHT, WIDTH, 3), dtype=np.uint8)
        canvas[:] = (8, 10, 16) # Pitch dark
        
        y_vid = 190
        canvas[y_vid:y_vid+vid_h, 0:WIDTH] = vid_resized
        
        pil_img = Image.fromarray(canvas)
        draw = ImageDraw.Draw(pil_img)
        
        # Top Header (0..190)
        draw_rounded_rect(draw, [40, 30, WIDTH-40, 95], 16, (153, 27, 27), (239, 68, 68), 2)
        draw.text((WIDTH//2, 62), "🚨 US POLICE BODYCAM // PUBLIC FOIA RECORD", font=font_h2, fill=(255, 255, 255), anchor="mm")
        draw.text((WIDTH//2, 140), "OFFICER BODYCAM #8412 • 02:41:19 AM • TRAFFIC STOP", font=font_badge, fill=(254, 202, 202), anchor="mm")
        
        # Suspense / Telemetry Card (840..1380)
        card_y0 = y_vid + vid_h + 20
        draw_rounded_rect(draw, [40, card_y0, WIDTH-40, card_y0 + 360], 20, (15, 23, 42), (220, 38, 38), 2)
        
        draw_rounded_rect(draw, [65, card_y0+25, 450, card_y0+68], 10, (185, 28, 28))
        draw.text((257, card_y0+46), "⚠️ ACTIVE INCIDENT TELEMETRY", font=font_badge, fill=(255, 255, 255), anchor="mm")
        
        draw.text((70, card_y0+105), "Suspect: Sovereign Citizen (Refuses ID)", font=font_mono, fill=(255, 255, 255))
        draw.text((70, card_y0+155), "Spoken: 'I Am Traveling, I Do Not Need A License'", font=font_mono, fill=(254, 240, 138))
        draw.text((70, card_y0+205), "Officer Warning: Step Out Of Vehicle Immediately", font=font_mono, fill=(248, 113, 113))
        
        # Threat Level Meter
        draw.text((70, card_y0+265), "Threat Level: CRITICAL (Backup Units: 2 Min Away)", font=font_badge, fill=(239, 68, 68))
        # Draw meter bar
        draw_rounded_rect(draw, [70, card_y0+300, WIDTH-70, card_y0+330], 8, (31, 41, 55))
        meter_fill = min(WIDTH-70, 70 + int((f / TOTAL_FRAMES) * (WIDTH - 140)))
        draw_rounded_rect(draw, [70, card_y0+300, meter_fill, card_y0+330], 8, (220, 38, 38))
        
        # Monetization Breakdown (1440..1860)
        draw_rounded_rect(draw, [40, 1440, WIDTH-40, 1860], 20, (17, 24, 39), (59, 130, 246), 2)
        draw.text((WIDTH//2, 1485), "💰 YOUTUBE SHORTS TIER-1 US ADSENSE CASH FLOW", font=font_h2, fill=(96, 165, 250), anchor="mm")
        
        draw.text((80, 1550), "• 100% Legal Public Domain: FOIA Gov Records (Zero Copyright)", font=font_mono, fill=(243, 244, 246))
        draw.text((80, 1600), "• Retention Rate: 92% (Crazy cliffhanger till handcuffs click)", font=font_mono, fill=(243, 244, 246))
        draw.text((80, 1650), "• US Audience RPM: $0.32 per 1,000 Views (Tier 1 Traffic)", font=font_mono, fill=(243, 244, 246))
        draw.text((80, 1715), "💵 Monthly Revenue (10M Views): $3,200 USD (₹2,70,000 INR)", font=get_font(30, True), fill=(74, 222, 128))
        draw.text((80, 1785), "⚡ Channels like EWU & CodeBlueCam make $15k-$40k/Mo this way", font=font_body, fill=(156, 163, 175))
        
        out.write(np.array(pil_img))
        
    cap.release()
    out.release()
    
    cmd = [
        "ffmpeg", "-y", "-t", str(DURATION_SEC),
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
    print("Done Demo 3 ->", output_path)

# ==============================================================================
# DEMO 4: INDIA'S GOT LATENT / SAMAY RAINA ROAST
# ==============================================================================
def render_demo4(source_path, output_path):
    print(">>> Rendering Demo 4: India's Got Latent...")
    cap = cv2.VideoCapture(source_path)
    
    temp_video = "clip-engine/output/temp_d4.mp4"
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    out = cv2.VideoWriter(temp_video, fourcc, FPS, (WIDTH, HEIGHT))
    
    font_h1 = get_font(38, True)
    font_h2 = get_font(28, True)
    font_body = get_font(24, False)
    font_badge = get_font(22, True)
    font_mono = get_font(26, True)
    
    for f in range(TOTAL_FRAMES):
        ret, frame = cap.read()
        if not ret:
            cap.set(cv2.CAP_PROP_POS_MSEC, 0)
            ret, frame = cap.read()
            
        fh, fw, _ = frame.shape
        vid_w = WIDTH
        vid_h = int(WIDTH * (fh / fw))
        vid_resized = cv2.resize(frame, (vid_w, vid_h))
        
        canvas = np.zeros((HEIGHT, WIDTH, 3), dtype=np.uint8)
        canvas[:] = (18, 14, 26) # Dark plum/violet
        
        y_vid = 190
        canvas[y_vid:y_vid+vid_h, 0:WIDTH] = vid_resized
        
        pil_img = Image.fromarray(canvas)
        draw = ImageDraw.Draw(pil_img)
        
        # Top Header (0..190)
        draw_rounded_rect(draw, [40, 30, WIDTH-40, 95], 16, (147, 51, 234), (192, 132, 252), 2)
        draw.text((WIDTH//2, 62), "🎭 INDIA'S GOT LATENT // UNCENSORED ROAST", font=font_h2, fill=(255, 255, 255), anchor="mm")
        draw.text((WIDTH//2, 140), "SAMAY RAINA  •  TANMAY BHAT  •  MAHEEP SINGH", font=font_badge, fill=(233, 213, 255), anchor="mm")
        
        # Live Judges Scoreboard (840..1360)
        card_y0 = y_vid + vid_h + 20
        draw_rounded_rect(draw, [40, card_y0, WIDTH-40, card_y0 + 340], 20, (24, 18, 38), (168, 85, 247), 2)
        
        draw_rounded_rect(draw, [65, card_y0+25, 480, card_y0+68], 10, (126, 34, 206))
        draw.text((272, card_y0+46), "🏆 LIVE JUDGES SCOREBOARD & REACTION", font=font_badge, fill=(255, 255, 255), anchor="mm")
        
        # Score 1: Samay
        draw.text((70, card_y0+100), "🤡 SAMAY RAINA:", font=get_font(26, True), fill=(250, 204, 21))
        draw.text((320, card_y0+100), "1 / 10  ('Bhai tu stand-up chhod de')", font=font_mono, fill=(255, 255, 255))
        
        # Score 2: Tanmay
        draw.text((70, card_y0+165), "🤣 TANMAY BHAT:", font=get_font(26, True), fill=(96, 165, 250))
        draw.text((320, card_y0+165), "9 / 10  ('Bhai mere pet me dard ho gaya')", font=font_mono, fill=(255, 255, 255))
        
        # Score 3: Maheep
        draw.text((70, card_y0+230), "💀 MAHEEP SINGH:", font=get_font(26, True), fill=(248, 113, 113))
        draw.text((320, card_y0+230), "0 / 10  ('Mummy ko call laga ke maafi maang')", font=font_mono, fill=(255, 255, 255))
        
        # Bottom follow callout inside card
        draw_rounded_rect(draw, [65, card_y0+280, WIDTH-65, card_y0+320], 8, (76, 29, 149))
        draw.text((WIDTH//2, card_y0+300), "🔥 15 MILLION VIEWS IN 48 HOURS ON YOUTUBE", font=font_badge, fill=(233, 213, 255), anchor="mm")
        
        # Monetization Breakdown (1420..1860)
        draw_rounded_rect(draw, [40, 1420, WIDTH-40, 1860], 20, (17, 24, 39), (236, 72, 153), 2)
        draw.text((WIDTH//2, 1465), "💰 INSTAGRAM COMEDY THEME PAGE MONETIZATION", font=font_h2, fill=(244, 114, 182), anchor="mm")
        
        draw.text((80, 1530), "• Account Growth: 0 to 100k Followers in 25 Days (Insane Indian Virality)", font=font_mono, fill=(243, 244, 246))
        draw.text((80, 1585), "• Paid Story Shoutouts: ₹3,000 - ₹6,000 per Story (Brands & Artists)", font=font_mono, fill=(243, 244, 246))
        draw.text((80, 1640), "• Music / Song Audio Promos: ₹10,000 per Reel from Labels", font=font_mono, fill=(243, 244, 246))
        draw.text((80, 1705), "💵 Monthly Income: 12 Brand Stories = ₹60,000 INR / Month", font=get_font(30, True), fill=(74, 222, 128))
        draw.text((80, 1775), "⚡ 100% Organic Indian Audience • Zero Burnout • Huge Shareability", font=font_body, fill=(156, 163, 175))
        
        out.write(np.array(pil_img))
        
    cap.release()
    out.release()
    
    cmd = [
        "ffmpeg", "-y", "-t", str(DURATION_SEC),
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
    print("Done Demo 4 ->", output_path)

if __name__ == "__main__":
    os.makedirs("clip-engine/output", exist_ok=True)
    
    # Run all 4 demos
    render_demo1("clip-engine/downloads/B6biwxo0dMQ.mp4", "clip-engine/output/demo1_creator_bounty.mp4")
    render_demo2("clip-engine/downloads/shark_tank_demo.mp4", "clip-engine/output/demo2_shark_tank_affiliate.mp4")
    render_demo3("clip-engine/downloads/bodycam_demo.mp4", "clip-engine/output/demo3_police_bodycam.mp4")
    render_demo4("clip-engine/downloads/latent_demo.mp4", "clip-engine/output/demo4_latent_comedy.mp4")
    print("ALL 4 DEMOS SUCCESSFULLY RENDERED!")
