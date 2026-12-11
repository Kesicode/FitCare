# FitCare

**Train well. Feel stronger.**

FitCare is a local-first AI fitness and posture tracking companion powered by real-time computer vision. It tracks joint angles on CPU or GPU, counts repetitions automatically, provides non-medical form coaching, and records long-term workout analytics through both a **Localhost Web App** and a **PyQt5 Desktop App**.

---

## Key Features

- **Dashboard**: Daily overview of repetitions, active workout duration, estimated calories, 7-day activity chart, personal goal progress, and recent session history.
- **Live Training**: Real-time webcam, browser camera, or video-file pose tracking via RTMPose (COCO-17 keypoints), joint-angle overlays, Start / Pause / Stop & Finish session controls, live form observations, rate-limited voice guidance, and post-set summaries.
- **Exercise Library**: Searchable and filterable catalog with Start-to-Target vector pose diagrams, targeted muscles, execution instructions, camera framing tips, and a **Custom Exercise Builder** persisted to `data/exercises.json`.
- **Workout History & Analytics**: Historical session log, `7D` / `14D` / `30D` / `Recent Active` trend charts, personal records (PRs), monthly calendar view, and exercise-wise totals.
- **Profile & Settings**: Custom display name, fitness goal, metric/imperial units, body weight for calorie estimation, theme accents, camera & RTMPose model selection, and daily/weekly targets.

---

## Project Structure

| Path | Purpose |
| :--- | :--- |
| `web_app.py` | Localhost HTTP & MJPEG web server (`FitCareWebRuntime`) |
| `web/` | Frontend web interface (`index.html`, `styles.css`, `app.js`) |
| `run.py` | Desktop PyQt5 application entry point |
| `exercise_counters.py` | Angle-based `ExerciseCounter` with smoothing, debouncing, and rep telemetry |
| `core/` | RTMPose processor, coaching engine, voice coach, profile & workout persistence |
| `app/` & `ui/` | Desktop window, navigation, charts, dialogs, and page views |
| `data/` | Exercise definitions (`exercises.json`), goals, profile, and workout history |
| `models/` | Local ONNX models (`yolox_nano` + `rtmpose-t/s/m`) |
| `tests/` | Automated unit and runtime test suite |

---

## Getting Started (Local)

### 1. Create a Virtual Environment & Install Dependencies

```bash
git clone https://github.com/Kesicode/FitCare.git
cd FitCare

python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS / Linux:
source .venv/bin/activate

pip install -r requirements.txt
```

### 2. Run FitCare

```bash
# Localhost Web UI (http://127.0.0.1:8000)
python web_app.py

# Or Desktop PyQt5 App
python run.py
```

### 3. Run Tests

```bash
python -m unittest discover -s tests -v
```

---

## Web Deployment (Vercel)

FitCare includes `vercel.json`, `package.json`, and `.vercelignore` for static web deployment on Vercel (using `localStorage` persistence and Browser Camera preview when no local Python backend is attached):

- **Framework Preset**: `Other`
- **Build Command**: `npm run build`
- **Output Directory**: `public`

---

## Custom Exercises

Add custom movements directly in **Exercise Library -> + Add Custom Exercise** or by editing `data/exercises.json` using COCO-17 keypoint indices (`0` Nose, `5/6` Shoulders, `7/8` Elbows, `9/10` Wrists, `11/12` Hips, `13/14` Knees, `15/16` Ankles).

---

## License & Attribution

- **Author**: [Kesicode](https://github.com/Kesicode/FitCare)
- **License**: MIT License (see [LICENSE](LICENSE))
- **Pose Estimation**: [rtmlib / RTMPose](https://github.com/Tau-J/rtmlib)

*Disclaimer: FitCare provides general fitness movement feedback based on camera joint-angle measurements. It does not detect injuries or provide medical diagnosis.*
