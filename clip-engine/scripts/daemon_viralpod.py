#!/usr/bin/env python3
"""
VIRALPOD 2.0: Master Autonomous Daemon Runner
==============================================
Runs continuously and strictly obeys the 12:00 PM to 8:20 PM IST window:
- 12:05 PM : Auto-Scout & Queue Sync
- 12:30 PM : Publish Slot 1 (Lunch Peak)
- 03:15 PM : Publish Slot 2 (Afternoon Break)
- 05:45 PM : Publish Slot 3 (Evening Commute)
- 07:50 PM : Publish Slot 4 (Prime Evening)
- 08:10 PM : Run Analytics Audit
- 08:20 PM – 12:00 PM : Deep Dormant Sleep
"""

import datetime
import json
import os
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).parent.parent
SCRIPTS_DIR = ROOT / "scripts"
PYTHON = sys.executable

def get_ist_now() -> datetime.datetime:
    utc_now = datetime.datetime.now(datetime.timezone.utc)
    ist_tz = datetime.timezone(datetime.timedelta(hours=5, minutes=30))
    return utc_now.astimezone(ist_tz)

def is_within_window(now: datetime.datetime) -> bool:
    cur = now.time()
    return datetime.time(12, 0) <= cur <= datetime.time(20, 20)

def run_script(script_name: str, args: list = None) -> bool:
    cmd = [PYTHON, str(SCRIPTS_DIR / script_name)] + (args or [])
    print(f"\n⚡ [{get_ist_now().strftime('%I:%M:%S %p IST')}] Executing: {script_name} {' '.join(args or [])}")
    res = subprocess.run(cmd)
    return res.returncode == 0

def daemon_loop(run_once: bool = False, poll_interval_sec: int = 60):
    print("\n=======================================================")
    print("🤖 VIRALPOD 2.0: AUTONOMOUS SOCIAL MEDIA MANAGER DAEMON")
    print("=======================================================")
    print("⏰ Operating Window: 12:00 PM – 08:20 PM IST (4 Reels Daily)")
    print("🌙 Dormant Window:   08:20 PM – 12:00 PM (Next Day)")
    print(f"🚀 Started At:       {get_ist_now().strftime('%Y-%m-%d %I:%M:%S %p IST')}")
    print("=======================================================\n")

    executed_actions_today = set()
    current_day = get_ist_now().strftime("%Y-%m-%d")

    while True:
        now = get_ist_now()
        day_str = now.strftime("%Y-%m-%d")
        time_str = now.strftime("%H:%M") # e.g. "17:15"

        # Reset daily actions on day roll
        if day_str != current_day:
            current_day = day_str
            executed_actions_today.clear()

        # Check operating window boundary
        if not is_within_window(now):
            print(f"🌙 [{now.strftime('%I:%M %p IST')}] Outside operating window (12:00 PM – 8:20 PM). System dormant.")
            if run_once:
                break
            time.sleep(300) # Sleep 5 minutes
            continue

        print(f"🟢 [{now.strftime('%I:%M %p IST')}] Active Window. Checking schedule triggers...")

        # 1. 12:05 PM: Wake-up scouting
        if time_str >= "12:05" and "scout_done" not in executed_actions_today:
            run_script("scout_trending_streams.py")
            run_script("schedule_manager.py", ["--sync"])
            executed_actions_today.add("scout_done")

        # 2. Slot 1: 12:30 PM
        if time_str >= "12:30" and "slot_1" not in executed_actions_today:
            run_script("schedule_manager.py", ["--publish-slot", "1"])
            executed_actions_today.add("slot_1")

        # 3. Slot 2: 03:15 PM (15:15)
        if time_str >= "15:15" and "slot_2" not in executed_actions_today:
            run_script("schedule_manager.py", ["--publish-slot", "2"])
            executed_actions_today.add("slot_2")

        # 4. Slot 3: 05:45 PM (17:45)
        if time_str >= "17:45" and "slot_3" not in executed_actions_today:
            run_script("schedule_manager.py", ["--publish-slot", "3"])
            executed_actions_today.add("slot_3")

        # 5. Slot 4: 07:50 PM (19:50)
        if time_str >= "19:50" and "slot_4" not in executed_actions_today:
            run_script("schedule_manager.py", ["--publish-slot", "4"])
            executed_actions_today.add("slot_4")

        # 6. 08:10 PM: Daily Analytics Audit
        if time_str >= "20:10" and "daily_audit" not in executed_actions_today:
            run_script("audit_account_analytics.py")
            executed_actions_today.add("daily_audit")

        if run_once:
            break

        time.sleep(poll_interval_sec)

if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description="VIRALPOD 2.0 Autonomous Daemon Runner")
    parser.add_argument("--once", action="store_true", help="Run a single check tick and exit")
    parser.add_argument("--interval", type=int, default=60, help="Check interval in seconds (default: 60s)")
    args = parser.parse_args()
    daemon_loop(run_once=args.once, poll_interval_sec=args.interval)
