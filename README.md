# Disneyland React Sandbox

Progressive, teaching-focused React project that evolves a simple static “park map” into a richer interactive experience while introducing one core concept at a time.

## 🚀 Quick Start

This project contains multiple, standalone applications, one for each step of the tutorial.

Each step lives as its own complete Vite app at the repo root, e.g. `app-step-01-static`, `app-step-02-state`, ...

To run any step, navigate into its directory, install its dependencies, and run the dev server.

Example for Step 1:

```powershell
cd app-step-01-static
npm install
npm run dev
```

Each app is fully independent and does not share any modules or configuration.

Tip: In VS Code, you can "Open Folder" into any `app-step-*` directory to work in isolation.

## 📘 Tutorial

A full step-by-step guide will be created at `docs/TUTORIAL.md`.

## 🔀 Switching Steps (single-app mode)

Edit `src/main.jsx` and uncomment exactly one import + the matching `createRoot` render block. Example:

```jsx
// import AppStep05 from './steps/AppStep05_Derived.jsx';
// createRoot(document.getElementById('root')).render(<AppStep05 />)
```

Return to the final version by re-enabling:

```jsx
import App from './App.jsx';
createRoot(document.getElementById('root')).render(<App />);
```

## 🧱 Concepts by Step (Summary)

| Step | Focus |
|------|-------|
| 01 | Static components & layout |
| 02 | `useState` basics |
| 03 | Props + event handlers up |
| 04 | Lists & keys |
| 05 | Derived data (`useMemo` intro idea) |
| 06 | Conditional rendering |
| 07 | Side effects + persistence (`useEffect`) |
| 08 | Controlled input + filtering |
| 09 | `useRef` + keyboard UX (/ focus) |
| 10 | Tailwind polish + composition |

See the tutorial doc for instructor notes, challenges, and extension ideas.

## 🧪 Optional Ideas for Students

- Add a new land dynamically.
- Extract a custom hook for persistence.
- Add sorting (alphabetical or busiest first).
- Animate tile highlight on selection.

## 🛠 Tech Stack

- React + Vite
- Tailwind CSS (final stage only)
- Plain CSS for learning clarity in early steps

## 📄 License

Educational sandbox – adapt freely for classroom use.

---
Happy teaching & exploring! 🎓
# disneylandmap-react
