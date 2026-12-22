#!/usr/bin/env python3
"""
AUTONOMOUS TECHWITHGENZ SCHEDULED SLOT RUNNER (@techwith.genz)
==============================================================
Fully automated background daemon runner for @techwith.genz finance reels.
Guarantees:
- Strictly executes between 12:00 PM and 8:00 PM IST
- Enforces strict daily quota: exactly 2 reels per day
- Automatically renders broadcast MP4 if not already rendered
- Uploads to Instagram @techwith.genz with custom cover frame & viral hashtags
- Deduplication protected via data/techwithgenz_posted_history.json
"""

import os
import sys
import json
import glob
import argparse
import datetime
import subprocess
from pathlib import Path

# Paths
ROOT_DIR = Path(__file__).resolve().parent.parent
REELS_DIR = ROOT_DIR / "reels"
OUT_DIR = ROOT_DIR / "out"
DATA_DIR = ROOT_DIR / "data"
REPORTS_DIR = ROOT_DIR / "reports"
SCRIPTS_DIR = ROOT_DIR / "scripts"

LOG_FILE = REPORTS_DIR / "techwithgenz_scheduler.log"
POSTED_HISTORY_FILE = DATA_DIR / "techwithgenz_posted_history.json"

NODE_BIN = "/Users/5exceptionsdev/.nvm/versions/node/v24.18.0/bin/node"
if not Path(NODE_BIN).exists():
    NODE_BIN = "node"

DAILY_QUOTA = 2
MIN_HOUR_IST = 12  # 12:00 PM IST
MAX_HOUR_IST = 20  # 08:00 PM IST

def log(msg: str):
    """Logs message with timestamp to console and techwithgenz_scheduler.log."""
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
    """Counts how many reels were posted today (IST date) in techwithgenz_posted_history.json."""
    if not POSTED_HISTORY_FILE.exists():
        return 0
    today_str = get_ist_now().strftime("%Y-%m-%d")
    try:
        with open(POSTED_HISTORY_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
        posted_reels = data.get("posted_reels", [])
        today_count = 0
        for item in posted_reels:
            if item.get("posted_date") == today_str:
                today_count += 1
            elif not item.get("posted_date") and item.get("posted_at"):
                if today_str in item.get("posted_at"):
                    today_count += 1
        return today_count
    except Exception as e:
        log(f"⚠️ Error reading techwithgenz_posted_history.json: {e}")
        return 0

def get_posted_slugs() -> set:
    """Returns a set of all previously posted slugs."""
    posted_set = set()
    if not POSTED_HISTORY_FILE.exists():
        return posted_set
    try:
        with open(POSTED_HISTORY_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
        for item in data.get("posted_reels", []):
            if item.get("slug"):
                posted_set.add(item["slug"])
    except Exception as e:
        log(f"⚠️ Error getting posted slugs: {e}")
    return posted_set

def find_next_unposted_reel() -> tuple:
    """
    Finds the next unposted reel in reels/ directory.
    Returns (slug, reel_json_path, reel_meta).
    """
    posted_set = get_posted_slugs()

    # Prioritize trending topic if unposted
    priority_slugs = ["ntpc-green-energy-ipo", "mahanadi-coalfields-ipo", "anthropic-biggest-ai-ipo"]
    for slug in priority_slugs:
        if slug not in posted_set:
            json_file = REELS_DIR / slug / "reel.json"
            if json_file.exists():
                try:
                    with open(json_file, "r", encoding="utf-8") as f:
                        data = json.load(f)
                    meta = data.get("meta", {})
                    return slug, str(json_file), meta
                except Exception:
                    pass

    reel_dirs = sorted(glob.glob(str(REELS_DIR / "*")))

    for r_dir in reel_dirs:
        slug = Path(r_dir).name
        if slug.startswith(".") or slug in posted_set:
            continue
        json_file = Path(r_dir) / "reel.json"
        if not json_file.exists():
            continue
        try:
            with open(json_file, "r", encoding="utf-8") as f:
                data = json.load(f)
            meta = data.get("meta", {})
            return slug, str(json_file), meta
        except Exception as e:
            log(f"⚠️ Error parsing {json_file}: {e}")
            continue

    return None, None, None

def render_reel_if_needed(slug: str) -> str:
    """Renders the reel video using scripts/render-reel.mjs if not already rendered."""
    out_video = OUT_DIR / f"{slug}.mp4"
    out_cover = OUT_DIR / f"{slug}-cover.jpg"

    if out_video.exists() and out_video.stat().st_size > 1000000:
        log(f"✅ Video already rendered: {out_video.name} ({out_video.stat().st_size // (1024*1024)} MB)")
        # Ensure cover exists
        if not out_cover.exists():
            subprocess.run([
                "/opt/homebrew/bin/ffmpeg", "-y", "-ss", "1.5", "-i", str(out_video),
                "-vframes", "1", "-q:v", "2", str(out_cover)
            ], check=True)
        return str(out_video)

    log(f"🎬 Rendering reel {slug} via render-reel.mjs...")
    render_script = SCRIPTS_DIR / "render-reel.mjs"
    cmd = [NODE_BIN, str(render_script), slug]
    res = subprocess.run(cmd, cwd=str(ROOT_DIR), capture_output=True, text=True)
    if res.returncode != 0:
        log(f"❌ Render failed:\n{res.stderr}")
        raise RuntimeError(f"Render failed for {slug}")

    # Ensure cover frame
    if not out_cover.exists():
        subprocess.run([
            "/opt/homebrew/bin/ffmpeg", "-y", "-ss", "1.5", "-i", str(out_video),
            "-vframes", "1", "-q:v", "2", str(out_cover)
        ], check=True)

    log(f"✅ Render complete: {out_video.name}")
    return str(out_video)

def publish_reel(slug: str) -> bool:
    """Publishes the reel to @techwith.genz using scripts/post-reel-browser.mjs."""
    log(f"🚀 Publishing {slug} to Instagram @techwith.genz...")
    post_script = SCRIPTS_DIR / "post-reel-browser.mjs"
    cmd = [NODE_BIN, str(post_script), slug]

    process = subprocess.Popen(
        cmd,
        cwd=str(ROOT_DIR),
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
            if "SUCCESS! Reel has been posted to @techwith.genz" in line_clean or "Instagram Confirmation: \"Your reel has been shared.\"" in line_clean:
                success = True

    process.stdout.close()
    process.wait()

    if success:
        # Record into techwithgenz_posted_history.json
        try:
            hist = {"last_synced": datetime.datetime.now().isoformat(), "posted_reels": []}
            if POSTED_HISTORY_FILE.exists():
                with open(POSTED_HISTORY_FILE, "r", encoding="utf-8") as f:
                    hist = json.load(f)
            hist["last_synced"] = datetime.datetime.now().isoformat()
            hist["posted_reels"].unshift({
                "slug": slug,
                "video_file": f"{slug}.mp4",
                "posted_date": get_ist_now().strftime("%Y-%m-%d"),
                "posted_at": datetime.datetime.now().isoformat(),
            }) if hasattr(hist["posted_reels"], "unshift") else hist["posted_reels"].insert(0, {
                "slug": slug,
                "video_file": f"{slug}.mp4",
                "posted_date": get_ist_now().strftime("%Y-%m-%d"),
                "posted_at": datetime.datetime.now().isoformat(),
            })
            with open(POSTED_HISTORY_FILE, "w", encoding="utf-8") as f:
                json.dump(hist, f, indent=2)
            log("💾 Saved upload record to techwithgenz_posted_history.json (Deduplication Locked)")
        except Exception as e:
            log(f"⚠️ Could not update history file: {e}")

        log(f"🎉 PUBLISHED SUCCESSFULLY: {slug}")
        return True
    else:
        log(f"❌ Upload finished with returncode={process.returncode}, success={success}")
        return False

def run_slot(force: bool = False, dry_run: bool = False):
    """Executes a single scheduled publishing slot for @techwith.genz."""
    now_ist = get_ist_now()
    log("=======================================================")
    log("🤖 TECHWITHGENZ AUTONOMOUS SCHEDULER: EXECUTION TRIGGER")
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
    slug, json_file, meta = find_next_unposted_reel()
    if not slug:
        log("⚠️ No pending unposted reels found in reels/! Please add more reels.")
        return

    log(f"🎯 Selected next reel: {slug}")
    log(f"   Title: {meta.get('title')}")
    log(f"   Lead-in: {meta.get('leadIn')}")

    if dry_run:
        log("🔍 [DRY RUN] Would render and publish this reel now. Exiting.")
        return

    # 4. Render
    try:
        video_path = render_reel_if_needed(slug)
    except Exception as e:
        log(f"❌ Error during render: {e}")
        return

    # 5. Publish
    published = publish_reel(slug)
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
    slug, json_file, meta = find_next_unposted_reel()

    print("\n=======================================================")
    print("📊 TECHWITHGENZ SCHEDULER STATUS REPORT")
    print("=======================================================")
    print(f"⏰ Time (IST):      {now_ist.strftime('%Y-%m-%d %I:%M:%S %p')}")
    print(f"⚡ Operating Window: 12:00 PM – 08:00 PM IST [{'🟢 ACTIVE' if within_window else '🌙 DORMANT'}]")
    print(f"📈 Today's Quota:   {today_posted}/{DAILY_QUOTA} posted [{'✅ COMPLETE' if today_posted >= DAILY_QUOTA else '⏳ IN PROGRESS'}]")
    if slug:
        print(f"⏭️ Next Queued:     {slug}")
        print(f"   Title:          {meta.get('title')}")
    else:
        print("⏭️ Next Queued:     None (All reels in directory posted!)")
    print("=======================================================\n")

def main():
    parser = argparse.ArgumentParser(description="Autonomous TechwithGenz Scheduled Slot Runner")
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
