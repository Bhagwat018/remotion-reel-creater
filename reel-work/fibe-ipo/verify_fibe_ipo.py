import json, subprocess, os
import cv2
import numpy as np

MP4 = "out/fibe-ipo.mp4"
cap = cv2.VideoCapture(MP4)
fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

# 1. Motion: mean frame difference per second (sampled every 0.5s -> per-second average)
# 3. Fill: non-background pixel % inside safe area (y 300..1400) every 0.5s
# 14. Theme: mean luminance
# 17. Top-safe: first foreground pixel row (diff from bgBase #F7F8FC -> RGB(247,248,252))

BG_RGB = np.array([247, 248, 252], dtype=np.float32)

sample_indices = list(range(0, total_frames, int(fps * 0.5)))
fills = []
lums = []
top_rows = []
prev_gray = None
diffs = []

for idx in sample_indices:
    cap.set(cv2.CAP_PROP_POS_FRAMES, idx)
    ok, bgr = cap.read()
    if not ok:
        continue
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB).astype(np.float32)
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY).astype(np.float32)
    lums.append(float(np.mean(gray)))
    if prev_gray is not None:
        diffs.append(float(np.mean(np.abs(gray - prev_gray))))
    prev_gray = gray

    # Foreground mask: pixels differing significantly (>18) from background gradient range
    # Background gradient goes roughly (247,248,252) -> (232,241,253), so check luminance < 228 or strong color
    dist = np.linalg.norm(rgb - BG_RGB, axis=2)
    fg = (dist > 28).astype(np.uint8)

    # Row occupancy in safe area y=300..1400
    safe_fg = fg[300:1400, :]
    row_occ = np.mean(safe_fg, axis=1) > 0.03
    fills.append(float(np.mean(row_occ) * 100.0))

    # Top-safe check: any strong foreground (dist > 45) in y=0..299
    top_fg = (np.linalg.norm(rgb[0:299, :] - BG_RGB, axis=2) > 45)
    top_pct = float(np.mean(top_fg) * 100.0)
    top_rows.append(top_pct)

cap.release()

# Export frame 0 as cover.png
cap2 = cv2.VideoCapture(MP4)
ok, bgr0 = cap2.read()
if ok:
    cv2.imwrite("out/fibe-ipo-cover.png", bgr0)
cap2.release()

# Extract review frames (fps=1/3)
os.makedirs("/tmp/review_frames_fibe", exist_ok=True)
subprocess.run(["ffmpeg", "-y", "-i", MP4, "-vf", "fps=1/3", "/tmp/review_frames_fibe/frame_%02d.jpg"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", MP4]).decode().strip())

report = {
    "resolution": f"{w}x{h}",
    "fps": fps,
    "totalFrames": total_frames,
    "durationSec": round(dur, 2),
    "motionMeanDiff": round(float(np.mean(diffs)), 2) if diffs else 0,
    "motionMinDiff": round(float(np.min(diffs)), 2) if diffs else 0,
    "fillMeanPct": round(float(np.mean(fills)), 2),
    "fillMinPct": round(float(np.min(fills)), 2),
    "top300StrongFgMaxPct": round(float(np.max(top_rows)), 2),
    "meanLuminance": round(float(np.mean(lums)), 2),
    "minLuminance": round(float(np.min(lums)), 2),
}
print(json.dumps(report, indent=2))
