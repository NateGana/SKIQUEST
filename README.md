# SKIQUEST – Skiing Academy & Simulator
*Learn the Mountain. Master the Slopes.* Vanilla HTML/CSS/JS, no backend, no build step.

## Run it
1. Extract `SKIQUEST.zip`.  2. Open the folder in VS Code.  3. Double-click `index.html` (or use the Live Server extension).

## Use it
- **Navigation:** sidebar on desktop, ☰ menu on mobile. **Lessons:** Skiing Academy → pick a lesson → *Mark as completed*.
- **Simulator:** W/↑ accelerate, S/↓ brake, A/D or ←/→ turn, Space jump, P pause, R restart, C camera. On phones/tablets use the on-screen buttons.
- **Saving:** automatic via `localStorage`. **Reset:** Profile & Settings → Reset progress (asks for confirmation).

## Files
- `index.html` – all sections and script/CSS links. `css/style.css` – theme & layout, `simulator.css` – HUD/overlay, `responsive.css` – tablet/mobile.
- `data/` – lessons, glossary, 30 quiz questions, fictional destinations.
- `js/storage.js` save data · `navigation.js` sections · `lessons.js` academy · `equipment.js` explorer · `mountain.js` course builder · `skier.js` physics · `simulator.js` renderer/game loop/sound · `training.js` drills · `quiz.js` · `achievements.js` · `profile.js` · `app.js` start-up, dashboard, Mountain Explorer.
