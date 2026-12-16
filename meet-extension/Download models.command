#!/bin/bash
# Run once: downloads MediaPipe's hand and face models into the extension's models/ folder.
DIR="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$DIR/models"
echo "Downloading the hand model…"
curl -fL -o "$DIR/models/hand_landmarker.task" "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task" || echo "Could not download the hand model"
echo "Downloading the face model…"
curl -fL -o "$DIR/models/face_landmarker.task" "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task" || echo "Could not download the face model"
ls -lh "$DIR/models"
echo "Done. Open chrome://extensions and press the reload button (↻) on Snowed In."
