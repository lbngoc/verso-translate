<h1 align="center">
  <img src="assets/logo.png" alt="Verso Logo" width="128" height="128"><br>
  Verso Translate
</h1>

<p align="center">
  <strong>A small translator for selected or typed text, on macOS and Windows.</strong><br>
  Select, press a shortcut, read. No account. No telemetry.
</p>

<p align="center">
  <a href="https://github.com/lbngoc/verso-translate/releases/latest"><img src="https://img.shields.io/github/v/release/lbngoc/verso-translate?label=Version&color=2f7bbf" alt="Version"></a>
  <a href="https://github.com/lbngoc/verso-translate/releases"><img src="https://img.shields.io/github/downloads/lbngoc/verso-translate/total?label=Downloads&color=2f7bbf" alt="Downloads"></a>
  <a href="#-homebrew-macos"><img src="https://img.shields.io/badge/Homebrew%20Cask-lbngoc%2Ftap%2Fverso-2f7bbf" alt="Homebrew Cask"></a>
  <a href="#-winget-windows"><img src="https://img.shields.io/badge/WinGet-lbngoc.Verso-2f7bbf" alt="WinGet"></a>
  <img src="https://img.shields.io/badge/macOS-13.0%2B-5ba02e" alt="macOS 13.0+">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-5ba02e" alt="Windows 10 | 11">
</p>

---

### (Chọn ngôn ngữ dưới đây / Choose your language below)

<a href="README_vi.md"><img src="https://img.shields.io/badge/Language-Ti%E1%BA%BFng%20Vi%E1%BB%87t-c4473d" alt="Language: Tiếng Việt"></a>
<a href="README.md"><img src="https://img.shields.io/badge/Language-English-5ba02e" alt="Language: English"></a>

---

<p align="center">
  <img src="assets/screenshot.png" alt="Verso Settings, Engines tab" width="100%">
</p>

---

## 📥 Download & Install

### 🍺 Homebrew (macOS)

```bash
brew install --cask lbngoc/tap/verso
```

> **Updates:** Verso updates itself once you agree to the automatic check, so `brew upgrade` is not needed
> (the cask is marked `auto_updates`).

### 🪟 winget (Windows)

> **Pending review:** the winget package is [waiting for review by the winget-pkgs moderators](https://github.com/microsoft/winget-pkgs/pull/484566),
> so this command does not find it yet. Until then, use the installer under **Manual download** below.

```powershell
winget install lbngoc.Verso
```

> **Updates:** Verso updates itself once you agree to the automatic check, so `winget upgrade` is not needed.
> Windows SmartScreen still asks for one confirmation, because the installer is not code-signed yet.

### 📦 Manual download

|    System    |  Status  |                                          Download                                          | Guide                         |
| :----------: | :------: | :----------------------------------------------------------------------------------------: | :---------------------------- |
| **macOS** (Apple Silicon) | ✅ Ready | [📥 Verso_aarch64.dmg](https://github.com/lbngoc/verso-translate/releases/latest/download/Verso_aarch64.dmg) | [Install guide](INSTALL.md#macos) |
| **macOS** (Intel) | ✅ Ready | [📥 Verso_x64.dmg](https://github.com/lbngoc/verso-translate/releases/latest/download/Verso_x64.dmg) | [Install guide](INSTALL.md#macos) |
| **Windows** (64-bit) | ✅ Ready | [📥 Verso_x64-setup.exe](https://github.com/lbngoc/verso-translate/releases/latest/download/Verso_x64-setup.exe) | [Install guide](INSTALL.md#windows) |

Every release also publishes [`SHA256SUMS.txt`](https://github.com/lbngoc/verso-translate/releases/latest/download/SHA256SUMS.txt); the verification commands are in
[INSTALL.md](INSTALL.md).

<details>
<summary><strong>⚠️ macOS: the app does not open?</strong></summary>

The build is signed with Verso's own certificate but not notarized, so macOS blocks it once with "Apple could not verify 'Verso'
is free of malware".

1. Dismiss the alert with **Done** (not **Move to Trash**).
2. Open **System Settings › Privacy & Security**, scroll to **Security** and click **Open Anyway** next to
   Verso, then enter your login password. The button is offered for about an hour after the blocked attempt.
3. On macOS 13 and 14 you can also right-click `Verso` in `Applications` and choose **Open**.
4. Turn on Verso in **Privacy & Security › Accessibility** (macOS 27: **Device Control and Data Access**; 27.3 and later: **System & App Protection Override**, where you add Verso with **+** and choose **Override System Protections**) so it can read the selected text.

The Terminal fallback is in [INSTALL.md](INSTALL.md).

</details>

<details>
<summary><strong>⚠️ Windows: SmartScreen blocks the installer?</strong></summary>

The Windows build is not code-signed yet. On "Windows protected your PC" choose **More info**, then
**Run anyway**. The installer needs no administrator rights.

</details>

## ✨ Features

### 🔥 Highlights

- ⌨️ **Select, press, read** — `Alt+Shift+Z` shows a small tooltip next to the selection that grows into the translation. With nothing selected, a small **Nothing selected · Type text** bubble offers the translator instead
- 🔊 **Listen** — `Alt+Shift+S` reads the selection aloud without opening a window
- 🧰 **Selection bar** (experimental; on by default on macOS, off by default on Windows) — select text with the mouse and a small bar with **Translate** and **Listen** appears beside it. Switch it on or off in **Settings › General**
- 🖼️ **Translate a screen region** (optional) — `Alt+Shift+X` dims the screen; drag around text in an image, a video or an app that cannot be selected, and the text opens in the translation panel next to it, where you can correct it before it is translated. Off until you turn it on in **Settings › General › Screen translation**; the picture never leaves your computer's memory
  macOS reminds you from time to time that Verso can read the screen. Verso reads it only when you use Translate Screen, and the picture never leaves your Mac.
- 🪟 **Translation panel** — click the Dock icon, press `Alt+Shift+T`, or choose it in the menu bar or tray menu to translate text you type; `Tab` swaps the languages. A gear in the panel and popup opens Settings
- 🧭 **Easy to find** — a Dock icon on macOS (optional), a menu bar or tray icon whose click opens the menu, and a Setup that guides the first steps and the macOS permission
- 🕘 **History, off by default** — keep your translations on this computer only, search them, star favorites; repeated texts are answered instantly, single words show meanings and examples, and texts up to 5,000 characters are translated in parts. Switch History on in **Settings › General**
- 🔁 **Two engines, automatic fallback** — Google Translate and Microsoft Translator (Bing); no account or API key
- 🎯 **Standard keys in the popup and panel** — `Esc` closes, `⌘C` (Windows `Ctrl+C`) copies the translation when nothing is selected, `⌘−` `⌘=` `⌘0` change the text size
- 🔄 **Updates itself** — signed, verified downloads, once you agree to the automatic check

### 📋 Everything

- 🌐 **Automatic source language** and dozens of target languages
- 🗣️ **English or Vietnamese interface**
- 🎨 **Light and dark themes**, with the Verso teal or the system accent
- ⚙️ **Shortcut recorder** — change any shortcut in **Settings › Shortcuts**; updates never change a key you saved
- 📋 **Clipboard prefill** — on by default for new installs: new clipboard text is pasted into the panel each time it opens; turn it off in Setup's last step or **Settings › Shortcuts**. Text that password managers mark as private is never pasted
- 🐞 **Report a problem** from the tray or Settings, with the log tail prefilled into the issue form

### 🛡️ Privacy

- 🚫 **No telemetry** — nothing is collected about you
- 🚫 **No account** — no sign-in, no API key
- 🔎 **Clear about where your text goes** — only the engine you use receives it; see [PRIVACY.md](PRIVACY.md)

---

## 📚 Documentation

- [INSTALL.md](INSTALL.md) — install on macOS and Windows, checksums, permissions, updates
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) — blocked engines, shortcuts, logs, updates, reporting
- [PRIVACY.md](PRIVACY.md) — which engine receives your text
- [TERMS.md](TERMS.md) — terms for the binaries
- [CHANGELOG.md](CHANGELOG.md) — what each release contains
- [THIRD_PARTY.md](THIRD_PARTY.md) — third-party notices
- [SECURITY.md](SECURITY.md) — reporting a problem privately

---

## 💬 Report a problem or suggest an idea

- 🐞 [Report a problem](https://github.com/lbngoc/verso-translate/issues/new?template=bug_report.yml) (Verso › About › Report a problem… fills the form for you)
- 💡 [Suggest an idea or a feature](https://github.com/lbngoc/verso-translate/issues/new?template=feature_request.yml)

Write in English or Vietnamese. You need a free GitHub account.

---

## 📄 License

This repository holds the published documents and the release downloads. The terms that apply to the binaries are in [TERMS.md](TERMS.md).

Copyright © 2026 Ngoc Luong.

