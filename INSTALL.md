# Installing Verso

Written for **Verso 0.1.15** (macOS 13 or later; Windows 10 or 11, 64-bit). The macOS build is signed with
Verso's own (self-signed) certificate but not notarized, and the Windows build is unsigned, so both systems ask for one confirmation on the first
launch; the steps below cover it.

Take the installer from the [latest release](../../releases/latest) page:

| System | File |
|---|---|
| macOS, Apple Silicon (M1 and later) | `Verso_aarch64.dmg` |
| macOS, Intel | `Verso_x64.dmg` |
| Windows, 64-bit | `Verso_x64-setup.exe` |

## Homebrew (macOS)

```sh
brew install --cask lbngoc/tap/verso
```

The cask removes the download quarantine flag after installing, so the first-launch warning below does not
appear. Homebrew does not upgrade the app (the cask is marked `auto_updates`): Verso updates itself.

## Verify the download (recommended)

Each release lists the SHA-256 of every file in `SHA256SUMS.txt`.

macOS:

```sh
shasum -a 256 Verso_aarch64.dmg
```

Windows (PowerShell):

```powershell
Get-FileHash .\Verso_x64-setup.exe -Algorithm SHA256
```

The value must match the line for that file in `SHA256SUMS.txt`. If it does not, download the file again
from the release page.

## macOS

If you installed with Homebrew, skip steps 1–2: start Verso from `Applications`; the cask already cleared the
quarantine flag, and Accessibility is asked for as in step 3.

1. Open the `.dmg` and drag **Verso** into `Applications`. On macOS 26 the `.dmg` itself can be blocked the
   same way ("Not Opened"): dismiss it with **Done**, use **Open Anyway** as in step 2 for the `.dmg`, then
   continue.
2. The first launch is blocked by Gatekeeper because the build is not notarized; the alert reads
   "Apple could not verify 'Verso' is free of malware". Dismiss it with **Done** (not **Move to Trash**),
   then open **System Settings › Privacy & Security** and scroll to **Security**: a line about Verso has
   an **Open Anyway** button. Click it, enter your login password, then open Verso again. The button is
   offered for about an hour after the blocked attempt, so do this right away. On macOS 13 and 14 you can
   also right-click (Control-click) `Verso` in `Applications` and choose **Open**, then **Open** again.
3. Verso asks for the **Accessibility** permission the first time it needs to read a selection. Grant it in
   **System Settings › Privacy & Security › Accessibility** (switch Verso on; the first time, confirm with
   your password). Without it, translating a selection cannot read the text; the quick panel still works.
   macOS 27 calls it **Device Control and Data Access**. From macOS 27.3 it is **System & App Protection
   Override**: add Verso with **+** and choose **Override System Protections**
   ([watch the steps](https://apps.ngoclb.com/verso-translate/#mac27)).
   If Verso is listed and switched on but still asks after an update, choose **Reset and Grant Again** in
   its setup window and switch Verso on in the list that opens (see
   [TROUBLESHOOTING.md](TROUBLESHOOTING.md)).
4. Start Verso. The mark (two arrows) appears in the menu bar. Select some text in another app and press
   `Alt+Shift+Z`; the result appears next to the selection. `Alt+Shift+T` opens the quick panel.
   Selecting text with the mouse also shows a small Translate and Listen bar (experimental, on by default;
   turn it off in **Settings › General**).
   Verso keeps a Dock icon, which opens the panel, and a menu bar mark, which opens the menu (turn the Dock
   icon off in **Settings › General** to keep only the menu bar mark).

Verso starts with the system at login only if **Launch at login** is enabled in Settings.

## Windows

1. Run `Verso_x64-setup.exe`.
2. Windows SmartScreen shows "Windows protected your PC" because the build is unsigned. Choose **More
   info**, then **Run anyway**. The installer needs no administrator rights and installs for the current
   user.
3. Start **Verso** from the Start menu. The mark (two arrows) appears in the notification area; if it is
   hidden, open the overflow arrow next to the clock.
4. Select some text in another app and press `Alt+Shift+Z`; the result appears next to the selection.
   `Alt+Shift+T` opens the quick panel.

To remove Verso, use **Settings › Apps › Installed apps › Verso › Uninstall** (or `uninstall.exe` in
`%LOCALAPPDATA%\Verso`).

## First use

The first launch guides you one step at a time (the step number is shown at the top):

1. **Language and look** — the language Verso speaks to you, the language to translate into, and the theme.
2. **Welcome** — what Verso does, in three pictures.
3. **Services** — choose which services may receive your text (Google and Microsoft are both on by default;
   at least one must stay on).
4. **Permission** (macOS) — a picture shows what macOS will ask. **Open System Settings** opens the
   right list and turns this window into a small guide beside it; switch Verso on (macOS 27.3 and later: add it
   with **+**) and the guide disappears by itself.
5. **Translate text on the screen** — optional, and off until you turn it on.
6. **Try it now** — press your translate shortcut to translate a sample sentence.
7. **Ready** — a picture of where Verso lives (the Dock and the menu bar on macOS; the tray on Windows),
   then a few switches: automatic update checks, opening Verso at login, pasting new clipboard text into the
   panel, and the selection bar.

**Start** opens the translation panel. If the permission is still missing, a sheet lists what
will not work yet and lets you grant it or continue anyway. Everything can be changed later in
**Settings** (the gear in the panel, the app menu, or the tray menu), and **Settings › About › Run Setup
Again** repeats the introduction.

If you reinstall Verso and macOS no longer lists it as allowed, Setup opens again on the permission step
(unless you chose **Continue Anyway** before).

On macOS Verso has a Dock icon: click it, or launch Verso again, to open the panel. Hide the icon in
**Settings › General › Show Verso in the Dock**; Verso then stays in the menu bar. Clicking the menu bar
(or Windows tray) icon opens the menu; **Settings › General › Clicking the menu bar icon** switches that to
the panel.

Shortcuts can be changed in **Settings › Shortcuts**: click a field and type the combination (macOS shows
`⌥⇧Z`), ↺ restores the default (the new defaults: Translate `⌥⇧Z`, Listen `⌥⇧S`, panel `⌥⇧T`; saved keys are never changed by an update) and ⌫ clears it. The three actions are Translate selection, Listen to selection
and Quick panel. On macOS a global shortcut needs no permission beyond Accessibility; if another app owns
the combination, Verso says so and asks for another. The same card has the option to paste
new clipboard text into the panel each time it opens: on for new installs, and text that password managers mark
as private is never pasted.

## Screen translation (optional)

Switch on **Settings › General › Screen translation** to get a fourth action, `⌥⇧X` (`Alt+Shift+X`; change
it in **Settings › Shortcuts**): the screen dims, you drag around some text, and the translation panel opens
next to it with the text it read, which you can correct before it is translated. It is off until you switch
it on.

- **macOS 14 or later.** Verso needs the **Screen Recording** permission (**System Settings › Privacy &
  Security › Screen & System Audio Recording**). Verso opens the right pane; after you switch it on, macOS
  may ask Verso to quit and reopen before the permission works (**Quit & Reopen**, or **Restart Verso** in
  Verso's own window). macOS 13 shows the option as unavailable.
- **Windows** needs no permission, but a language with text recognition must be installed in **Settings ›
  Time & language › Language & region** (English is usually there). Without one the option says so.
- The picture is read in memory by the system's own recogniser and dropped at once: it is never saved, never
  sent anywhere; only the recognised text goes to your chosen translation service.

## Updates

Verso updates itself. When the check (about every 4 hours) finds a newer stable release, the tray shows
**Update available** and **About** in Settings gets a red badge. **Settings › About** shows the release
notes with **Install Now**, **Install on Quit** and **Skip This Version**, and the download progress;
**Check for Updates…** there asks at once. An install downloads the update, verifies its signature with the
key built into the app and replaces the installed version; a download that does not verify is discarded
and the current version keeps working. Pre-release builds are never offered, a skipped version stays
hidden until a newer one appears, and the automatic check can be switched off in **Settings › About**.

## Where your data lives

- macOS settings: `~/Library/Application Support/app.versotranslate/settings.json`; logs:
  `~/Library/Logs/app.versotranslate/verso.log`.
- Windows settings: `%APPDATA%\app.versotranslate\settings.json`; logs:
  `%LOCALAPPDATA%\app.versotranslate\logs\verso.log`.

Nothing is stored off the device. See [PRIVACY.md](PRIVACY.md).
