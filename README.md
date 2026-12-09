# Arnab Adhikari — Sci-Fi Python Core Portfolio

Next-generation, GPU-accelerated Sci-Fi portfolio themed around **Python** mastery — engineered for 60 FPS performance on both mobile and desktop with zero lag.

## Highlights

- **Python Sci-Fi Neural Core UI**: Adaptive neural constellation & Python bytecode canvas, kernel boot preloader, glitch-scramble hero title, orbital HUD avatar scanner, interactive `developer.py` REPL, and Python Ecosystem Mastery flagship module.
- **Smart Phone vs. Desktop Screenshot Framing**: Automatically inspects each project screenshot's natural aspect ratio (`orientation: "auto"`):
  - **Phone screenshots** (portrait, e.g. `aa-news.jpg`) render in full inside a holographic smartphone frame with zero cropping.
  - **Desktop screenshots** (landscape) render inside a widescreen sci-fi browser window frame.
  - **Missing screenshots** render a clean Python HUD schematic placeholder until you add the image.
- **Always-Visible Live Demo & Code Buttons**: Every project card displays both buttons. Projects without a live URL yet show a styled pending state and HUD toast notification — simply add the URL to `demo` in `js/projects.js` to activate.
- **Zero-Lag Mobile & Desktop Performance**: GPU-only CSS animations (`transform`, `opacity`, `clip-path`), capped canvas DPR, automatic background-tab pause, and touch-aware effects.

## Adding Screenshots & Live Demo Links

1. Drop screenshots inside `images/` matching the filenames in `js/projects.js` (e.g. `friendly-flux.jpg`, `beyonder-ai.jpg`, `money-manager.jpg`, etc.).
2. Update `demo: null` to `demo: "https://your-live-link"` in `js/projects.js` whenever a deployment goes live.
3. Portrait phone screenshots and landscape desktop screenshots are detected automatically — or set `orientation: "phone"` / `"desktop"` per project if you want to override.

## Structure

```text
My-Portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── projects.js
│   └── script.js
├── images/
└── README.md
```

---

Crafted by Arnab Adhikari · Open to collaborations
