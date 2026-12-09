/* =====================================================
   Arnab Adhikari — Projects Data
   -----------------------------------------------------
   Tips for adding screenshots & links later:
   - Put screenshots in `images/` matching the `image` path.
   - `orientation`: "auto" (default) automatically detects
     phone (portrait) vs desktop (landscape) screenshots!
     You can also force "phone" or "desktop" if needed.
   - Set `demo: "https://..."` whenever a live link is ready;
     if `null`, the Live Demo button stays visible in a
     sleek "Coming Soon" HUD state.
   ===================================================== */

const PROJECTS = [
  /* ========== TEAM PROJECTS (Arnab + Anubhab) ========== */
  {
    title: "A.A. News",
    image: "images/aa-news.jpg",
    orientation: "auto",
    type: "team",
    desc: "A live Indian news portal with category filters, verified headlines and a clean reading experience. Backend by Arnab, Frontend by Anubhab.",
    tech: ["Python", "Flask", "News API", "Live"],
    demo: "https://arnabadhikari125117y.pythonanywhere.com/",
    code: "https://github.com/arnabadhikari777/AA-Nwes",
    creators: "Arnab (Backend) + Anubhab (Frontend)"
  },
  {
    title: "Friendly Flux",
    image: "images/friendly-flux.jpg",
    orientation: "auto",
    type: "team",
    desc: "Educational platform for Physics, Chemistry & Mathematics with interactive formulas, equation solving and visualizations. Live on PythonAnywhere.",
    tech: ["Python", "JavaScript", "Education", "Live"],
    demo: "https://arnabmathclass.pythonanywhere.com/",
    code: "https://github.com/arnabadhikari777/Math-class.",
    creators: "Arnab (Backend) + Anubhab (Frontend)"
  },
  {
    title: "Beyonder AI 2.0",
    image: "images/beyonder-ai.jpg",
    orientation: "auto",
    type: "team",
    desc: "Student-focused AI learning companion with multiple modes (Normal, Smart, Thinker, Speedy), Markdown & Math support. Installable as PWA.",
    tech: ["Python", "Flask", "AI", "PWA"],
    demo: "https://duttaanubhab777-code.github.io/Beyonder-Ai-2.0/",
    code: "https://github.com/arnabadhikari777/Beyonder-Ai-2.0",
    creators: "Arnab (Backend) + Anubhab (Frontend)"
  },

  /* ========== SOLO (UI improved by Anubhab) ========== */
  {
    title: "My Money Manager",
    image: "images/money-manager.jpg",
    orientation: "auto",
    type: "ui",
    desc: "Full personal-finance PWA with multi-account tracking (Bank, UPI, Cash with note denominations), budgets, statistics, encrypted notes, backup & push reminders.",
    tech: ["Python", "Flask", "SQLite", "PWA"],
    demo: null,
    code: "https://github.com/arnabadhikari777/my_money_maneger",
    creators: "Arnab (Core) · UI improved by Anubhab"
  },
  {
    title: "My Portfolio",
    image: "images/portfolio.jpg",
    orientation: "auto",
    type: "ui",
    desc: "This portfolio website itself. Originally built by Arnab, with significant UI/UX improvements and sci-fi Python-core visual engineering.",
    tech: ["HTML", "CSS", "JavaScript", "Sci-Fi UI"],
    demo: "https://arnabadhikari777.github.io/My-Portfolio./",
    code: "https://github.com/arnabadhikari777/My-Portfolio.",
    creators: "Arnab (Core) · UI improved by Anubhab"
  },

  /* ========== PURE SOLO PROJECTS ========== */
  {
    title: "My Weather App",
    image: "images/weather-app.jpg",
    orientation: "auto",
    type: "solo",
    desc: "Clean Flask weather app showing live temperature, humidity, wind speed and OpenWeatherMap icons for any city. Glass-style UI with gradient background.",
    tech: ["Python", "Flask", "API", "Live"],
    demo: "https://my-weather-app-ikey.onrender.com",
    code: "https://github.com/arnabadhikari777/My-weather-app",
    creators: null
  },
  {
    title: "Nebula Secret",
    image: "images/nebula-secret.jpg",
    orientation: "auto",
    type: "solo",
    desc: "Secure steganography & image-forensics suite. Hide secret messages inside images using LSB, or inspect EXIF metadata (camera, GPS, timestamps). Privacy-first — processed in memory.",
    tech: ["Python", "Flask", "Steganography", "Live"],
    demo: "https://nebula-secret.onrender.com",
    code: "https://github.com/arnabadhikari777/Nebula-Secret",
    creators: null
  },
  {
    title: "Nebula File Organizer",
    image: "images/file-organizer.jpg",
    orientation: "auto",
    type: "solo",
    desc: "Web-based tool that automatically sorts uploaded files into categories (Images, Documents, Videos, Audio, Archives) and returns a clean ZIP download.",
    tech: ["Python", "Flask", "Utility"],
    demo: null,
    code: "https://github.com/arnabadhikari777/Nebula-File-organizer",
    creators: null
  },
  {
    title: "Nebula QR Re-generator",
    image: "images/qr-regen.jpg",
    orientation: "auto",
    type: "solo",
    desc: "Smart payment & brand QR re-engineering studio. Upload any QR, restyle with custom colours, embed logo and download a fresh branded QR code.",
    tech: ["Python", "QR Code", "Utility"],
    demo: null,
    code: "https://github.com/arnabadhikari777/Nebula-QR-Re-generator",
    creators: null
  },
  {
    title: "Satellite Tracker",
    image: "images/satellite.jpg",
    orientation: "auto",
    type: "solo",
    desc: "Simple satellite tracking web app built with pure HTML. Track satellites in real time from the browser.",
    tech: ["HTML", "JavaScript", "Live"],
    demo: "https://arnabadhikari777.github.io/Satellite-Tracker/",
    code: "https://github.com/arnabadhikari777/Satellite-Tracker",
    creators: null
  },
  {
    title: "Nebula File Compressor",
    image: "images/file-compressor.jpg",
    orientation: "auto",
    type: "solo",
    desc: "Lightweight Python tool that compresses files and folders to reduce storage size easily.",
    tech: ["Python", "Utility"],
    demo: null,
    code: "https://github.com/arnabadhikari777/Nebula-File-Compressor",
    creators: null
  },
  {
    title: "Nebula Passportgrid",
    image: "images/passportgrid.jpg",
    orientation: "auto",
    type: "solo",
    desc: "JavaScript utility for generating passport-size photo grids and layouts.",
    tech: ["JavaScript", "Utility"],
    demo: null,
    code: "https://github.com/arnabadhikari777/Nebula-Passportgrid",
    creators: null
  }
];
