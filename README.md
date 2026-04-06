# Haknim — URL Shortener

> A brutalist-styled URL shortener with QR code generation, link history, and character savings stats. Uses free public APIs — no backend, no key, no signup.

---

## ✨ Features

- **URL Shortening** — Uses TinyURL API (fallback: is.gd) — both free and no key required
- **QR Code** — Auto-generated for every shortened link via QR Server API
- **Copy to Clipboard** — One-click copy with visual confirmation
- **Link History** — Last 20 links saved to localStorage
- **Stats** — Total shortened, today's count, total characters saved
- **Input Validation** — Checks for valid http/https URLs before submitting
- **Keyboard Support** — Press Enter to shorten
- **Brutalist Design** — Grid background, bold mono typography, hard shadows

---

## 🖥️ Live Demo

> **[View Live Demo](#)** ← *(https://github.com/Follytechnologies)*

---

## 🚀 Getting Started

```bash
git clone https://github.com/Follytechnologies/haknim-url-shortener.git
cd snip-url-shortener
open index.html
```

> ⚠️ Requires internet to call the TinyURL and QR code APIs.

---

## 📁 Project Structure

```
snip-url-shortener/
├── index.html  ← Layout and form
├── style.css   ← Brutalist monochrome aesthetic
├── app.js      ← API calls, QR, history, stats
└── README.md
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styles | CSS3 |
| Logic | Vanilla JavaScript (ES6+, async/await) |
| API 1 | TinyURL (`tinyurl.com/api-create.php`) |
| API 2 | is.gd (fallback, `is.gd/create.php`) |
| QR Code | QR Server API (`api.qrserver.com`) |
| Storage | localStorage (link history) |
| Fonts | Google Fonts — Space Grotesk, Space Mono |

---

## 📡 APIs Used

| API | Purpose | Key Required |
|-----|---------|-------------|
| TinyURL | URL shortening (primary) | ❌ No |
| is.gd | URL shortening (fallback) | ❌ No |
| QR Server | QR code image generation | ❌ No |

All three are free, public, and CORS-friendly — work directly from the browser.

---

## 📄 License

MIT — free to use and modify.

---

## 👤 Author

**Abdulhakeem Ahmad .F** — Pure Mathematics student & Software Developer
🖨️ Founder of **olly Technologies & D'BEST Design & Prints**
