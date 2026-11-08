# Mic64

A FANCY boot picker that lets you drop into seven original fan-made console homage dashboards, all in plain HTML/CSS/JS.

**Live site:** add your GitHub Pages URL here after you push.

## What this is

Mic64 is an **original fan homage** — not an emulator, not a firmware, not a game. Every pixel, animation, and sound is hand-written from scratch in CSS/SVG and the Web Audio API. No Microsoft code, assets, trademarks, or fonts are included.

## The picker

Open `index.html` and you get:

- A pre-boot splash with a procedural power-on sound
- Hardware detection (cores, memory, WebGL, synthetic benchmark)
- Seven era tiles you can arrow-key through
- Per-tile verdict chips: **UI / APPS / EMU** — tells you whether your browser can handle just the UI, the apps, or has headroom for the ROM-boot simulator
- Power-On transition with an original spin-up sound

## The seven eras

| Era | File | Style |
| --- | --- | --- |
| Era I (2001) | `consoles/xbox-og.html` | Original green blade wheel |
| Era II (2005) | `consoles/xbox-360.html` | NXE-style HD tabs + panorama |
| Era II Slim (2010) | `consoles/xbox-360-s.html` | Metro-style colored tiles |
| Era III (2013) | `consoles/xbox-one.html` | Wide tiles + snap view |
| Era III Slim (2016) | `consoles/xbox-one-s.html` | Light theme, 4K HDR media mode |
| Era IV Compact (2020) | `consoles/xbox-series-s.html` | Compact green, ribbon + resume |
| Era IV (2020) | `consoles/xbox-series-x.html` | Flagship hero tile dashboard |

Each is a self-contained HTML file: open it directly or from the picker.

## In every dashboard

- Boot animation + original procedural boot sound
- Menus, hover sounds, tab transitions
- Apps: Media (opens a local file in a `<video>`/`<audio>` element), Settings, Store (simulated), Friends (simulated)
- **ROM upload**: drop in `.rom`/`.iso`/anything. Nothing is uploaded to a server; nothing is emulated. The dashboard shows a themed "boot screen" simulation only.
- ESC returns to the picker

## Export a console

From the picker's **SETTINGS** panel, click any console to download that era as a single `.html` file. Open it anywhere — no server needed.

## Hardware verdicts

Each era has internal thresholds in `js/hardware.js` for UI/APPS/EMU. If your machine falls below, the tile gets a `LOW-SPEC`, `UI ONLY`, or `APPS` badge instead of `FULL`. All seven still *run* on a decent laptop; the badges are just honest signals.

## Why there's no real emulation

Original and current-gen Xbox hardware is x86 (and in Era I, a custom nVidia GPU + modified PIII). A general-purpose in-browser emulator for even the earliest era is a multi-year desktop project (see XEMU, Xenia). Mic64 doesn't pretend to be one. If you drop in a ROM, you get a themed boot screen, not a running game.

## Run it

Any static server works. From the project root:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. You can also just double-click `index.html`, but some browsers block local-file navigation between sibling folders — a tiny static server is nicer.

## Legal

"Xbox" and related marks belong to their respective owner. Mic64 is a non-affiliated fan homage. No Microsoft code, firmware, games, graphics, fonts, or audio is included. Every asset is original.

## License

MIT — see `LICENSE`.
