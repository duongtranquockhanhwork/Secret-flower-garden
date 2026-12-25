# Secret Flower Garden

An interactive web gift for someone special. A small garden sits under a night sky with five closed buds. Each tap opens a flower and reveals one thing you admire about them, and the sky slowly turns to dawn. After the last flower comes a letter, then a gentle invitation to go out together.

The page text is in Vietnamese and can be changed in one file.

## Features

- Five flowers drawn in SVG, each with its own shape and blooming animation
- Sky that moves from night to sunrise as the flowers open
- Letter that appears line by line, with optional background music and voice recording
- Invitation with a choice of places and a ready-to-copy reply message. "Let me think about it" is always a kind answer
- Occasion picked from the date: International Women's Day (8 March) or Vietnamese Women's Day (20 October)
- No framework, no build step, no tracking

## Getting started

Clone the repository and open `index.html` in a browser.

## Make it yours

All the text lives in `noi-dung.js`:

| Setting | What it does |
|---|---|
| `tenCoAy` / `tenBan` | The recipient's name / your name |
| `ngayLe` | `"tu-dong"` (automatic), `"8/3"` or `"20/10"` |
| `dieuMinhNho` | The five notes, one per flower, each with an optional photo |
| `thu` | The letter, one paragraph per line |
| `choDi` | Places to choose from |
| `linkNhanTin` | Your chat link (optional) |
| `nhac` / `ghiAm` | Paths to background music / your voice recording |

Music is not included. Put your own file at `nhac/nhac-nen.mp3`. Without it, the page simply plays no sound.

## Project structure

| File | Purpose |
|---|---|
| `index.html` | Page markup |
| `noi-dung.js` | Text and settings |
| `vuon-hoa.js` | Flowers, scenes and sound |
| `giao-dien.css` | Styles and animations |

## Built with

HTML, CSS and vanilla JavaScript. The bundled [Lora](https://fonts.google.com/specimen/Lora) font is under the SIL Open Font License (`font/OFL.txt`).
