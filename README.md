<div align="center">

<img src="assets/readme-banner.svg" alt="Linux For All — Master the Linux shell from Beginner to Advanced" width="100%" />

<br/><br/>

<img src="assets/readme-badges.svg" alt="72 Commands, 432 Examples, 21 Challenges, 45 Quizzes, 30 Apps across 7 package managers, Offline PWA, Zero Dependencies" width="100%" />

<br/><br/>

**[✨ Features](#-whats-inside) · [🗺️ Learning Journey](#️-learning-journey) · [🚀 Quick Start](#-quick-start) · [🧪 Practice Lab](#-interactive-practice-lab) · [📦 Must-Have Apps](#-must-have-apps-30-tools--7-package-managers) · [⌨️ Shortcuts](#️-keyboard-shortcuts) · [📁 Structure](#-project-structure)**

</div>

<br/>

> [!TIP]
> **Zero setup, zero tracking, zero bloat.** Clone, run `npm start`, and start mastering the Linux terminal in seconds—on desktop, tablet, or a `320px` phone, online **or completely offline**.

<img src="assets/readme-divider.svg" alt="" width="100%" />

## ✨ What's Inside

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🟢 72 Complete Commands</h3>
      <p><b>24 Beginner · 24 Intermediate · 24 Advanced</b><br/>
      Every command ships with syntax, operands, a full flags table, <b>6 progressive examples</b> with realistic output, tips, pitfalls, exit codes, and clickable cross-links.</p>
    </td>
    <td width="50%" valign="top">
      <h3>🧪 Interactive Shell Sandbox</h3>
      <p>Practice safely inside a simulated Linux filesystem with <b>pipes (<code>|</code>)</b>, <b><code>&amp;&amp;</code> chaining</b>, <b>redirection (<code>&gt;</code>, <code>&gt;&gt;</code>)</b>, quoting, history, Tab completion, and <b>21 auto-checked challenges</b>.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🛠️ 3 Live Developer Tools</h3>
      <p>Compute <code>chmod</code> octal/symbolic modes, design 5-field <b>Cron schedules</b> with the next 5 real run times, and highlight <b>Regex / <code>grep</code></b> matches live against editable logs.</p>
    </td>
    <td width="50%" valign="top">
      <h3>📦 30 Must-Have Apps</h3>
      <p>Switch instantly between <code>apt</code>, <code>dnf</code>, <code>pacman</code>, <code>zypper</code>, <code>apk</code>, <code>brew</code>, and <code>flatpak</code>—then bundle picks into one command or download an executable <b><code>setup.sh</code></b>.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🎯 Quizzes, Flashcards &amp; Streaks</h3>
      <p><b>45 quizzes</b> (Multiple Choice, <i>Spot the Bug</i>, and <i>Type the Command</i>), flip-card <b>Flashcards</b>, a <b>Daily Shell Review</b> streak tracker, and <b>9 milestone badges</b>.</p>
    </td>
    <td width="50%" valign="top">
      <h3>🔌 Offline PWA &amp; Deep Linking</h3>
      <p>Install to your home screen with full offline caching, share exact commands like <code>#/commands/grep</code> with Back/Forward support, and export Markdown, PDF, or JSON backups.</p>
    </td>
  </tr>
</table>

<img src="assets/readme-divider.svg" alt="" width="100%" />

## 🗺️ Learning Journey

```mermaid
flowchart LR
    A["🟢 Beginner (24)\npwd · ls · cd · cat\nmkdir · rm · man · wc"] --> B["🟡 Intermediate (24)\ngrep · find · sort · chmod\ntar · ps · curl · ssh"]
    B --> C["🟣 Advanced (24)\nsed · awk · xargs · jq\nrsync · ss · systemd · trap"]
    C --> D["🧪 Practice Lab\n21 Challenges · 45 Quizzes\nInteractive Flashcards"]
    D --> E["🏆 Shell Master\n9 Badges · Export Cheatsheet\nsetup.sh Toolkit"]
```

<details>
<summary><b>🟢 Beginner Commands (24 commands · 144 examples)</b></summary>
<br/>

`pwd` · `ls` · `cd` · `mkdir` · `rmdir` · `touch` · `cp` · `mv` · `rm` · `cat` · `less` · `head` · `tail` · `echo` · `wc` · `history` · `man` · `which` · `whoami` · `id` · `date` · `cal` · `uname` · `clear`

</details>

<details>
<summary><b>🟡 Intermediate Commands (24 commands · 144 examples)</b></summary>
<br/>

`grep` · `find` · `sort` · `uniq` · `cut` · `tr` · `diff` · `chmod` · `chown` · `tar` · `gzip` · `ln` · `ps` · `kill` · `pkill` · `free` · `uptime` · `du` · `df` · `curl` · `wget` · `ssh` · `ping` · `alias`

</details>

<details>
<summary><b>🟣 Advanced Commands (24 commands · 144 examples)</b></summary>
<br/>

`sed` · `awk` · `xargs` · `jq` · `tee` · `rsync` · `scp` · `ip` · `ss` · `dig` · `nc` · `systemctl` · `journalctl` · `lsof` · `strace` · `lsblk` · `mount` · `crontab` · `tmux` · `watch` · `nohup` · `dd` · `openssl` · `trap`

</details>

### 🧬 Smart Discovery Helpers
- **Command Anatomy Decoder** — Tap any color-coded token inside a command guide (`grep` · `-rn` · `"ERROR"` · `logs/` · `|` · `head` · `-n` · `3`) to decode what it does.
- **`"I want to…"` Task Finder** — Search **35 everyday goals** (*"see what's using port 3000"*, *"check HTTPS expiry"*, *"strip Windows CRLF"*, *"find files > 100 MB"*).
- **Command → App Cross-Links** — Discover modern drop-in upgrades right inside classic guides (`grep` → `ripgrep`, `cat` → `bat`, `find` → `fd`, `ls` → `eza`, `cd` → `zoxide`, `man` → `tldr`).

<img src="assets/readme-divider.svg" alt="" width="100%" />

## 🧪 Interactive Practice Lab

| Mode | What You Get |
| :--- | :--- |
| **💻 Sandbox Terminal** | 40+ simulated commands (`ls`, `grep`, `awk`, `sed`, `tar`, `ln -s`, `ps aux`, `kill`, `df`, `du`, `free`, `chmod`, `find`, `sort -h`, `cut`, `tr`, etc.) with live filesystem state, pipes, `&&` chains, `>`/`>>` redirection, and Tab completion |
| **🚀 21 Guided Challenges** | Progressive missions from hidden-file discovery to **Incident Response** (`ps aux \| grep node`, killing runaway worker PID `5012`, exporting reports) |
| **🎯 45 Skill Quizzes** | **Multiple Choice**, **Spot the Bug** (catch real traps like `sort file > file` & `rm -rf / tmp`), and **Type the Command** typing checks |
| **🃏 Flashcards** | Flip-card review deck filtered by level with instant **Mark Learned** and shuffle controls |

<img src="assets/readme-divider.svg" alt="" width="100%" />

## 📦 Must-Have Apps (30 Tools × 7 Package Managers)

Switch package managers once and every install command updates across the whole page:

| Distro / Manager | Command Prefix | Notes |
| :--- | :--- | :--- |
| 🟠 **Ubuntu / Debian** | `sudo apt update && sudo apt install -y` | Includes `batcat`/`fdfind` alias tips |
| 🔵 **Fedora / RHEL** | `sudo dnf install -y` | Clean DNF package names |
| 💠 **Arch Linux** | `sudo pacman -S --needed` | Skips already-installed tools |
| 🟢 **openSUSE** | `sudo zypper install -y` | Direct Zypper installs |
| 🩵 **Alpine** | `sudo apk add` | Lightweight container installs |
| 🍺 **Homebrew** | `brew install` / `--cask` | macOS & Linux support |
| 📦 **Flatpak** | `flatpak install -y flathub` | Includes **6 GUI apps**: VS Code, Obsidian, VLC, Flameshot, GIMP, Thunderbird |

> [!NOTE]
> Tap **`+ Bundle`** on any apps (or hit **Select Essentials** for a curated 10-app starter kit) to generate a single copy-ready command **or download an executable `setup.sh` script** (`#!/usr/bin/env bash` with `set -euo pipefail`).

<img src="assets/readme-divider.svg" alt="" width="100%" />

## 🚀 Quick Start

Requires **Node.js `>= 18`** — no `npm install` required.

```bash
# Start the built-in zero-dependency server
npm start
```

Open **http://127.0.0.1:3000** in your browser.

```bash
# Other ways to run
node server.js                      # Direct Node launch
npm run dev                         # Auto-restart while editing
PORT=8080 node server.js            # Use a custom port
HOST=0.0.0.0 PORT=3000 node server.js  # Share on local Wi-Fi (great for phones!)
python3 -m http.server 3000         # Alternative without Node.js
```

> [!IMPORTANT]
> **Already running on port `3000`?** If you see `EADDRINUSE`, stop the existing process or launch on another port with `PORT=8080 node server.js`.

<img src="assets/readme-divider.svg" alt="" width="100%" />

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `/` or `Ctrl+K` (`⌘K`) | Open instant command search palette |
| `←` / `→` | Step to previous / next command in the detail modal |
| `Esc` | Close active modal or search palette (restores focus) |
| `Tab` | Autocomplete commands & paths in the Practice Lab |
| `↑` / `↓` | Recall previous / next command in sandbox history |

<img src="assets/readme-divider.svg" alt="" width="100%" />

## 🏆 Progress, Themes & Offline PWA

- **9 Unlockable Milestone Badges** — `⚡ First Step` · `🌱 Beginner Complete` · `🔥 Intermediate Pro` · `🚀 Shell Architect` · `🏆 Shell Master` · `💻 Lab Explorer` · `🛠️ Incident Responder` · `🎯 Quiz Ace` · `📅 3-Day Streak`
- **Export & Backup** — Export **Markdown** cheatsheets, **Print / Save PDF** (`@media print`), **Backup JSON**, and validated **Restore JSON**
- **URL Deep Links** — Share direct routes: `#/commands/grep` · `#/paths` · `#/apps?distro=pacman` · `#/practice` · `#/saved` (full browser **Back / Forward** support)
- **Dark & Light Themes** — Crisp obsidian default + high-readability paper light mode
- **Installable PWA** — Precaches all 16 app assets via `sw.js` for seamless offline learning

<img src="assets/readme-divider.svg" alt="" width="100%" />

## 📁 Project Structure

```text
linux_for_all/
├── index.html              # Semantic app shell & all 5 views
├── server.js               # Zero-dependency Node.js static server (GET/HEAD/MIME/nosniff)
├── package.json            # start & dev scripts
├── manifest.json           # PWA web app manifest
├── sw.js                   # Offline Service Worker (network-first + precache)
├── assets/
│   ├── readme-banner.svg   # Colorful README hero banner
│   ├── readme-badges.svg   # Colorful SVG stat pills
│   └── readme-divider.svg  # Gradient section divider
├── icons/
│   └── icon.svg            # Vector app icon
├── css/
│   ├── styles.css          # Modular CSS aggregator
│   ├── base.css            # Theme tokens, dark/light palettes, reset & scrollbars
│   ├── layout.css          # Header, nav, hero, cards, modal & search palette
│   └── features.css        # Tools, apps, lab, flashcards, badges, print & a11y CSS
└── js/
    ├── app.js              # State, routing, rendering, events & PWA registration
    ├── sandbox.js          # Virtual Linux filesystem & shell emulator
    ├── tools.js            # Command anatomy, cron parser, focus trap & exports
    └── data/
        ├── beginner.js     # 24 Beginner commands × 6 examples
        ├── intermediate.js # 24 Intermediate commands × 6 examples
        ├── advanced.js     # 24 Advanced commands × 6 examples
        ├── curriculum.js   # Tracks, shell concepts, 21 challenges & 45 quizzes
        ├── apps.js         # 30 Must-Have Apps × 7 package managers
        └── enhancements.js # 35 Task Finder goals, app links, badges & extra labs
```

<img src="assets/readme-divider.svg" alt="" width="100%" />

## 🌍 Deploy Anywhere in Seconds

| Platform | Configuration |
| :--- | :--- |
| **GitHub Pages** | Push to GitHub → Settings → Pages → Deploy from root branch |
| **Netlify / Cloudflare Pages / Vercel** | Build command: *(none)* · Output directory: `.` |
| **Self-Hosted (VPS / Docker)** | Run `HOST=0.0.0.0 PORT=3000 node server.js` behind Caddy, Nginx, or Traefik |

## 🤝 Contributing

Contributions are always welcome! All content lives in clean ES modules under `js/data/`:

1. **Add a command** — Follow the schema in `beginner.js`, `intermediate.js`, or `advanced.js`, and list its `id` in `LEARNING_TRACKS`.
2. **Add an app** — Add `packages` (and optional `customInstall`) entries inside `js/data/apps.js`.
3. **Bump the PWA cache** — Increment `CACHE_NAME` in `sw.js` whenever updating static assets.

<div align="center">

<br/>

<img src="assets/readme-divider.svg" alt="" width="100%" />

**Built with vanilla HTML, CSS, JavaScript & Node.js** — no frameworks, no trackers, just Linux mastery.

`>_ happy hacking!`

</div>
