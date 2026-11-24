#!/usr/bin/env python3
"""
AUTONOMOUS VIRALPOD SCHEDULED SLOT RUNNER (@viralpod.in)
======================================================
Fully automated background daemon runner triggered by macOS LaunchAgent.
Guarantees:
- Strictly executes between 12:00 PM and 8:00 PM IST
- Enforces strict daily quota: exactly 2 reels per day
- Selects fresh, unposted viral configs (<20s, show_outro: false)
- Renders 1080x1920 60FPS letterbox MP4 (-14 LUFS broadcast audio)
- Uploads to Instagram @viralpod.in with custom cover & viral hashtags
- Deduplication protected via posted_history.json
"""

import os
import sys
import json
import glob
import re
import argparse
import datetime
import subprocess
from pathlib import Path

# Paths
CLIP_ENGINE_DIR = Path(__file__).resolve().parent.parent
ROOT_DIR = CLIP_ENGINE_DIR.parent
QUEUE_DIR = CLIP_ENGINE_DIR / "queue"
DATA_DIR = CLIP_ENGINE_DIR / "data"
OUTPUT_DIR = CLIP_ENGINE_DIR / "output"
REPORTS_DIR = CLIP_ENGINE_DIR / "reports"
SCRIPTS_DIR = CLIP_ENGINE_DIR / "scripts"
LOG_FILE = REPORTS_DIR / "scheduler.log"
POSTED_HISTORY_FILE = DATA_DIR / "posted_history.json"

NODE_BIN = "/Users/5exceptionsdev/.nvm/versions/node/v24.18.0/bin/node"
if not Path(NODE_BIN).exists():
    NODE_BIN = "node"

PYTHON_BIN = sys.executable

DAILY_QUOTA = 2
MIN_HOUR_IST = 12  # 12:00 PM IST
MAX_HOUR_IST = 20  # 08:00 PM IST

def log(msg: str):
    """Logs message with timestamp to both console and scheduler.log."""
    now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    formatted = f"[{now_str}] {msg}"
    print(formatted)
    try:
        REPORTS_DIR.mkdir(parents=True, exist_ok=True)
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(formatted + "\n")
    except Exception as e:
        print(f"Failed to write log: {e}", file=sys.stderr)

def get_ist_now() -> datetime.datetime:
    """Returns current datetime in Indian Standard Time (UTC+5:30)."""
    utc_now = datetime.datetime.now(datetime.timezone.utc)
    ist_tz = datetime.timezone(datetime.timedelta(hours=5, minutes=30))
    return utc_now.astimezone(ist_tz)

def is_within_operating_window() -> bool:
    """Checks if current IST time is strictly between 12:00 PM and 8:00 PM IST."""
    now_ist = get_ist_now()
    hour = now_ist.hour
    minute = now_ist.minute
    total_minutes = hour * 60 + minute
    # 12:00 PM = 720 mins, 8:00 PM = 1200 mins
    return 720 <= total_minutes <= 1200

def get_today_posted_count() -> int:
    """Counts how many reels were posted today (IST date) in posted_history.json."""
    if not POSTED_HISTORY_FILE.exists():
        return 0
    today_str = get_ist_now().strftime("%Y-%m-%d")
    try:
        with open(POSTED_HISTORY_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
        posted_reels = data.get("posted_reels", [])
        today_count = 0
        for item in posted_reels:
            # Check posted_date or parse posted_at
            p_date = item.get("posted_date", "")
            if p_date == today_str:
                today_count += 1
            elif not p_date and item.get("posted_at"):
                if today_str in item.get("posted_at"):
                    today_count += 1
        return today_count
    except Exception as e:
        log(f"⚠️ Error reading posted_history.json: {e}")
        return 0

def get_posted_slugs_and_files() -> set:
    """Returns a set of all previously posted slugs and video filenames."""
    posted_set = set()
    if not POSTED_HISTORY_FILE.exists():
        return posted_set
    try:
        with open(POSTED_HISTORY_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
        for item in data.get("posted_reels", []):
            if item.get("video_filename"):
                fn = item["video_filename"]
                posted_set.add(fn)
                posted_set.add(Path(fn).stem)
            if item.get("video_path"):
                fn = Path(item["video_path"]).name
                posted_set.add(fn)
                posted_set.add(Path(fn).stem)
            if item.get("slug"):
                posted_set.add(item["slug"])
    except Exception as e:
        log(f"⚠️ Error getting posted slugs: {e}")
    return posted_set

def find_next_queue_config() -> tuple:
    """
    Finds the next unposted reel config in clip-engine/queue/.
    Returns (config_path, config_dict).
    """
    posted_set = get_posted_slugs_and_files()
    config_files = sorted(glob.glob(str(QUEUE_DIR / "reel_*.json")))

    for cfg_file in config_files:
        try:
            with open(cfg_file, "r", encoding="utf-8") as f:
                cfg = json.load(f)
            slug = cfg.get("slug", "")
            video_fn = f"{slug}.mp4"

            if slug in posted_set or video_fn in posted_set:
                continue

            src_video = cfg.get("src_video", "")
            if not os.path.exists(src_video):
                log(f"⚠️ Source video missing for {cfg_file}: {src_video}")
                continue

            # Enforce constraints strictly:
            cfg["show_outro"] = False  # NEVER show outro card at end
            if cfg.get("duration", 12.0) > 19.5:
                cfg["duration"] = 12.0  # Must be < 20s

            # Write updated sanitized config back
            with open(cfg_file, "w", encoding="utf-8") as f:
                json.dump(cfg, f, indent=2)

            return cfg_file, cfg
        except Exception as e:
            log(f"⚠️ Error parsing {cfg_file}: {e}")
            continue

    return None, None

def render_config_if_needed(cfg_file: str, cfg: dict) -> str:
    """Renders the reel video if not already rendered."""
    slug = cfg["slug"]
    out_video = OUTPUT_DIR / f"{slug}.mp4"
    out_cover = OUTPUT_DIR / f"{slug}-cover.jpg"
    out_caption = OUTPUT_DIR / f"{slug}-caption.txt"

    if out_video.exists() and out_cover.exists() and out_caption.exists():
        if out_video.stat().st_size > 500000:
            log(f"✅ Video already rendered: {out_video.name} ({out_video.stat().st_size // 1024} KB)")
            return str(out_video)

    log(f"🎬 Rendering fresh reel for {slug}...")
    render_script = SCRIPTS_DIR / "render_letterbox_reel.py"
    cmd = [PYTHON_BIN, str(render_script), cfg_file]
    res = subprocess.run(cmd, cwd=str(CLIP_ENGINE_DIR), capture_output=True, text=True)
    if res.returncode != 0:
        log(f"❌ Render failed:\n{res.stderr}")
        raise RuntimeError(f"Render failed for {slug}")

    log(f"✅ Render complete: {out_video.name}")
    return str(out_video)

def publish_reel(video_path: str) -> bool:
    """Publishes the reel to @viralpod.in using post_reel_viralpod.mjs."""
    log(f"🚀 Publishing reel {Path(video_path).name} to Instagram @viralpod.in...")
    post_script = SCRIPTS_DIR / "post_reel_viralpod.mjs"
    cmd = [NODE_BIN, str(post_script), video_path]

    process = subprocess.Popen(
        cmd,
        cwd=str(CLIP_ENGINE_DIR),
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        bufsize=1
    )

    success = False
    for line in iter(process.stdout.readline, ''):
        line_clean = line.strip()
        if line_clean:
            log(f"  [UPLOADER] {line_clean}")
            if "SUCCESS! Your Reel is 100% LIVE" in line_clean:
                success = True

    process.stdout.close()
    process.wait()

    if process.returncode == 0 and success:
        log(f"🎉 PUBLISHED SUCCESSFULLY: {Path(video_path).name}")
        return True
    else:
        log(f"❌ Upload finished with returncode={process.returncode}, success={success}")
        return False

def run_slot(force: bool = False, dry_run: bool = False):
    """Executes a single scheduled publishing slot."""
    now_ist = get_ist_now()
    log("=======================================================")
    log("🤖 VIRALPOD AUTONOMOUS SCHEDULER: EXECUTION TRIGGER")
    log(f"⏰ Current IST: {now_ist.strftime('%Y-%m-%d %I:%M:%S %p')} ({now_ist.strftime('%H:%M')})")
    log(f"🎯 Policy: Exactly 2 Reels/Day between 12:00 PM and 8:00 PM IST")
    log("=======================================================")

    # 1. Operating Window Check
    within_window = is_within_operating_window()
    if not within_window and not force:
        log("🌙 Outside operating window (12:00 PM – 08:00 PM IST). Sleeping safely.")
        return

    # 2. Daily Quota Check
    today_posted = get_today_posted_count()
    log(f"📊 Today's Progress: {today_posted}/{DAILY_QUOTA} reels posted")
    if today_posted >= DAILY_QUOTA and not force:
        log(f"✅ Daily quota of {DAILY_QUOTA} reels already reached for today. No further uploads required.")
        return

    # 3. Find Next Reel
    cfg_file, cfg = find_next_queue_config()
    if not cfg:
        log("⚠️ No pending unposted reels found in queue! Please add more configs to queue/.")
        return

    slug = cfg["slug"]
    log(f"🎯 Selected next reel: {slug} (<20s, zero outro, high-CTR hook)")
    log(f"   Hook: {cfg.get('top_title')}")
    log(f"   Duration: {cfg.get('duration')}s")

    if dry_run:
        log("🔍 [DRY RUN] Would render and publish this reel now. Exiting.")
        return

    # 4. Render
    try:
        video_path = render_config_if_needed(cfg_file, cfg)
    except Exception as e:
        log(f"❌ Error during render: {e}")
        return

    # 5. Publish
    published = publish_reel(video_path)
    if published:
        new_posted = get_today_posted_count()
        log(f"🎉 Slot Complete! Total posted today: {new_posted}/{DAILY_QUOTA}")
    else:
        log("❌ Publishing failed. Check logs for details.")

def print_status():
    """Prints current status of scheduler, quota, and next queued reel."""
    now_ist = get_ist_now()
    within_window = is_within_operating_window()
    today_posted = get_today_posted_count()
    cfg_file, cfg = find_next_queue_config()

    print("\n=======================================================")
    print("📊 VIRALPOD SCHEDULER STATUS REPORT")
    print("=======================================================")
    print(f"⏰ Time (IST):      {now_ist.strftime('%Y-%m-%d %I:%M:%S %p')}")
    print(f"⚡ Operating Window: 12:00 PM – 08:00 PM IST [{'🟢 ACTIVE' if within_window else '🌙 DORMANT'}]")
    print(f"📈 Today's Quota:   {today_posted}/{DAILY_QUOTA} posted [{'✅ COMPLETE' if today_posted >= DAILY_QUOTA else '⏳ IN PROGRESS'}]")
    if cfg:
        print(f"⏭️ Next Queued:     {cfg['slug']} ({cfg.get('duration')}s)")
        print(f"   Hook:           {cfg.get('top_title')}")
        print(f"   Outro Suppressed: {not cfg.get('show_outro', False)}")
    else:
        print("⏭️ Next Queued:     None (All queued reels posted!)")
    print("=======================================================\n")

def main():
    parser = argparse.ArgumentParser(description="Autonomous ViralPod Scheduled Slot Runner")
    parser.add_argument("--force", action="store_true", help="Bypass operating window and quota checks")
    parser.add_argument("--dry-run", action="store_true", help="Test selection and render without publishing")
    parser.add_argument("--status", action="store_true", help="Print scheduler status and exit")
    args = parser.parse_args()

    if args.status:
        print_status()
    else:
        run_slot(force=args.force, dry_run=args.dry_run)

if __name__ == "__main__":
    main()
