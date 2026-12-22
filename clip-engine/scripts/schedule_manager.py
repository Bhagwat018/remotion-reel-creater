#!/usr/bin/env python3
"""
VIRALPOD 2.0: Automated 4-Slot Scheduler & Manager
===================================================
Manages the daily 4-reel publishing queue strictly between 12:00 PM and 8:20 PM IST:
- Slot 1: 12:30 PM IST (Lunch Peak)
- Slot 2: 03:15 PM IST (Afternoon Break)
- Slot 3: 05:45 PM IST (Evening Commute)
- Slot 4: 07:50 PM IST (Prime Pre-Dinner Binge)
- Audit:  08:10 PM IST (Analytics Scrape before 8:20 PM cutoff)
"""

import argparse
import datetime
import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).parent.parent
QUEUE_DIR = ROOT / "queue"
DATA_DIR = ROOT / "data"
OUTPUT_DIR = ROOT / "output"
SCRIPTS_DIR = ROOT / "scripts"

QUEUE_FILE = QUEUE_DIR / "daily_queue.json"
ANALYTICS_FILE = DATA_DIR / "analytics_history.json"
POSTED_HISTORY_FILE = DATA_DIR / "posted_history.json"

def is_reel_already_posted(video_path: str) -> bool:
    """Checks whether this video has already been posted to Instagram."""
    if not video_path:
        return False
    video_filename = Path(video_path).name
    if not POSTED_HISTORY_FILE.exists():
        return False
    try:
        with open(POSTED_HISTORY_FILE) as f:
            data = json.load(f)
        for item in data.get("posted_reels", []):
            if item.get("video_filename") == video_filename or Path(item.get("video_path", "")).name == video_filename:
                return True
            # Also check source_video_id
            src_id = item.get("source_video_id")
            if src_id and src_id in video_filename:
                return True
    except Exception:
        pass
    return False

SLOT_SCHEDULE = [
    {"slot": 1, "time_str": "12:30", "hour": 12, "minute": 30, "label": "Lunch Break Peak"},
    {"slot": 2, "time_str": "15:15", "hour": 15, "minute": 15, "label": "Afternoon Chai & Scroll"},
    {"slot": 3, "time_str": "17:45", "hour": 17, "minute": 45, "label": "Evening Commute Transit"},
    {"slot": 4, "time_str": "19:50", "hour": 19, "minute": 50, "label": "Prime Evening Binge"},
]

def get_ist_now() -> datetime.datetime:
    """Get current time in IST (UTC+5:30)."""
    utc_now = datetime.datetime.now(datetime.timezone.utc)
    ist_tz = datetime.timezone(datetime.timedelta(hours=5, minutes=30))
    return utc_now.astimezone(ist_tz)

def is_within_operating_window() -> bool:
    """Check if current time is strictly within 12:00 PM to 8:20 PM IST."""
    now = get_ist_now()
    start_time = datetime.time(12, 0)
    end_time = datetime.time(20, 20)
    current_time = now.time()
    return start_time <= current_time <= end_time

def load_or_init_queue() -> dict:
    """Load or initialize today's queue."""
    today_str = get_ist_now().strftime("%Y-%m-%d")
    if QUEUE_FILE.exists():
        try:
            with open(QUEUE_FILE) as f:
                data = json.load(f)
            if data.get("date") == today_str:
                return data
        except Exception:
            pass

    # Initialize new queue for today
    new_queue = {
        "date": today_str,
        "operating_window": "12:00 PM - 08:20 PM IST",
        "slots": []
    }
    for s in SLOT_SCHEDULE:
        new_queue["slots"].append({
            "slot": s["slot"],
            "scheduled_time": s["time_str"],
            "label": s["label"],
            "creator": "TBD",
            "hook": "TBD",
            "video_path": None,
            "cover_path": None,
            "status": "empty", # empty, ready, posted, failed
            "instagram_url": None,
            "posted_at": None
        })

    with open(QUEUE_FILE, "w") as f:
        json.dump(new_queue, f, indent=2)
    return new_queue

def save_queue(queue_data: dict):
    with open(QUEUE_FILE, "w") as f:
        json.dump(queue_data, f, indent=2)

def show_status():
    """Prints current queue status."""
    now = get_ist_now()
    queue = load_or_init_queue()
    within_window = is_within_operating_window()

    print("\n=======================================================")
    print("🤖 VIRALPOD 2.0: AUTONOMOUS 4-SLOT MANAGER STATUS")
    print("=======================================================")
    print(f"📅 Date:            {queue['date']}")
    print(f"⏰ Current IST:     {now.strftime('%I:%M:%S %p')} ({now.strftime('%H:%M')})")
    print(f"⚡ Operating Window: 12:00 PM – 08:20 PM IST [Status: {'🟢 ACTIVE' if within_window else '🌙 DORMANT SLEEP'}]")
    print("=======================================================\n")

    for s in queue["slots"]:
        status_icon = "⚪"
        if s["status"] == "ready":
            status_icon = "🟡 READY"
        elif s["status"] == "posted":
            status_icon = "🟢 LIVE"
        elif s["status"] == "empty":
            status_icon = "⚪ EMPTY"
        else:
            status_icon = f"🔴 {s['status'].upper()}"

        print(f"Slot {s['slot']} [{s['scheduled_time']} IST] — {s['label']}")
        print(f"  Creator: {s['creator']} | Hook: {s['hook']}")
        print(f"  Status:  {status_icon}")
        if s["instagram_url"]:
            print(f"  Link:    {s['instagram_url']}")
        if s["video_path"]:
            print(f"  File:    {Path(s['video_path']).name}")
        print()

def populate_queue_with_reels():
    """Populates empty slots with available or newly scouted GTA 6 reels."""
    queue = load_or_init_queue()
    today_str = queue["date"]

    # Slot 1: 12:30 IST - CarryMinati GTA 6 Vice City Insane Details (160px top pad, 10% zoomed, middle white text)
    s1 = queue["slots"][0]
    reel_s1 = OUTPUT_DIR / "kPPOjfhNH_E_clip01_split4060_reel.mp4"
    if s1["status"] in ["empty", "ready"] and reel_s1.exists():
        s1["creator"] = "CARRY MINATI"
        s1["hook"] = "GTA 6 VICE CITY INSANE DETAILS"
        s1["video_path"] = str(reel_s1)
        s1["cover_path"] = str(reel_s1).replace(".mp4", "-cover.jpg")
        s1["status"] = "ready"

    # Slot 2: 15:15 IST - CarryMinati GTA 6 Reaction (split4060)
    s2 = queue["slots"][1]
    reel_s2 = OUTPUT_DIR / "Ywtya3SHMvU_peak01_clip01_split4060_reel.mp4"
    if s2["status"] in ["empty", "ready"] and reel_s2.exists():
        s2["creator"] = "CARRY MINATI"
        s2["hook"] = "GTA 6 CRAZY REACTION"
        s2["video_path"] = str(reel_s2)
        s2["cover_path"] = str(reel_s2).replace(".mp4", "-cover.jpg")
        s2["status"] = "ready"

    # Slot 3: 17:45 IST - Techno Gamerz GTA 6
    s3 = queue["slots"][2]
    reel_s3 = OUTPUT_DIR / "rZM4k93pqvU_peak01_clip01_split_reel.mp4"
    if s3["status"] in ["empty", "ready"] and reel_s3.exists():
        s3["creator"] = "TECHNO GAMERZ"
        s3["hook"] = "GTA 6 TRAILER REACTION"
        s3["video_path"] = str(reel_s3)
        s3["cover_path"] = str(reel_s3).replace(".mp4", "-cover.jpg")
        s3["status"] = "ready"

    save_queue(queue)
    print("✅ Daily queue updated and synchronized with rendered GTA 6 assets!")
    show_status()

def publish_slot(slot_num: int) -> bool:
    """Publishes a specific slot reel to Instagram."""
    queue = load_or_init_queue()
    if not (1 <= slot_num <= 4):
        print(f"❌ Invalid slot: {slot_num}")
        return False

    slot = queue["slots"][slot_num - 1]
    if slot.get("status") == "posted":
        print(f"⏩ Slot {slot_num} ({slot['creator']}) is ALREADY LIVE on @viralpod.in! (Skipping duplicate post)")
        return True

    video_path = slot.get("video_path")

    if not video_path or not Path(video_path).exists():
        print(f"❌ Video file not ready for Slot {slot_num}: {video_path}")
        return False

    if is_reel_already_posted(video_path):
        print(f"❌ BLOCKED DUPLICATE: {Path(video_path).name} has already been posted to @viralpod.in!")
        print("Strict Deduplication Mandate: Refusing to re-upload identical content.")
        slot["status"] = "duplicate_blocked"
        save_queue(queue)
        return False

    print(f"\n🚀 [SLOT {slot_num}] Publishing to @viralpod.in ({slot['creator']}: {slot['hook']})...")
    cmd = [
        "node",
        str(SCRIPTS_DIR / "post_reel_viralpod.mjs"),
        str(video_path)
    ]
    res = subprocess.run(cmd)
    if res.returncode == 0:
        now_str = get_ist_now().strftime("%Y-%m-%d %H:%M:%S IST")
        slot["status"] = "posted"
        slot["posted_at"] = now_str
        save_queue(queue)
        print(f"🎉 Slot {slot_num} published successfully!")
        return True
    else:
        slot["status"] = "failed"
        save_queue(queue)
        print(f"❌ Failed to publish Slot {slot_num}")
        return False

def main():
    parser = argparse.ArgumentParser(description="VIRALPOD 4-Slot Daily Queue Manager")
    parser.add_argument("--status", action="store_true", help="Show current queue status")
    parser.add_argument("--sync", action="store_true", help="Sync queue with scouted/rendered reels")
    parser.add_argument("--publish-slot", type=int, choices=[1, 2, 3, 4], help="Publish a specific slot now")
    args = parser.parse_args()

    if args.status or len(sys.argv) == 1:
        show_status()
    elif args.sync:
        populate_queue_with_reels()
    elif args.publish_slot:
        publish_slot(args.publish_slot)

if __name__ == "__main__":
    main()
