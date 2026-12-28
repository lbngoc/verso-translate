# Changelog

All notable changes to Verso are listed here. The release pipeline publishes the section that matches
the release tag, so a tag needs its section before it is pushed.

## Unreleased

## 0.1.15 — 2026-12-28

### Added

- **History (off by default).** Turn it on in **Settings › General › Keep a History of Translations** to keep your
  translations on this computer only. Open it from the clock button in the panel or **History…** in the menu: search
  (accents and capitals do not matter), star favorites, copy, delete with Undo, or clear everything. Turning it off asks
  whether to keep or delete what was saved. Nothing is stored while it is off.
- **Repeated texts are instant.** A text you translated before is answered from memory, even offline, and says
  **From earlier**; **Translate Again** asks the service afresh.
- **Details for a word or a short phrase** (meanings by part of speech, examples, synonyms) when the service has them.
  Once opened, Details stays open the next time.
- **Long texts.** Up to 5,000 characters are translated in parts that appear as they finish; a part that fails can be retried.
- **macOS's screen reminder is explained:** Verso says up front that macOS will remind you it can read the screen, and that
  it reads only when you use Translate Screen.
- **Translate Screen gets its accurate reader ready in the background after an update (macOS),** so accents are kept from the
  first read once it is ready. Until then the panel says so in plain words.
- **The selection bar translates text highlighted inside full-screen terminal programs that copy their highlight (macOS).**

### Changed

- **Updates now come from a new address.** If you are on 0.1.14 or older, Verso updates to 0.1.15 first and then to the newest
  version.
- **Release downloads have simpler names** without the version number.

### Fixed

- **After Reset and Grant Again, Verso is back in the Settings list without adding it by hand** (macOS), and the
  tip for the few cases where it is not shows as soon as Settings opens.
- **Reset and grant again** now resets both permissions in one step and opens Settings with the guide (macOS).
- **Screen Recording:** Verso now says plainly that it must restart before the permission works, and comes back to where you
  were.
- **macOS 27:** Verso names the permission as macOS does ("Device Control and Data Access"; on 27.3 and later
  "System & App Protection Override", where it also says to add Verso with the plus button).
- **macOS's buttons and pane names are quoted as your Mac shows them,** even when Verso is in another language than your
  Mac (macOS).
- **Dragging the popup or the panel by its top bar moves it** (Windows); before, the popup closed as soon as you started.
- **Windows Terminal:** the translate shortcut no longer clears your selection and answers "Nothing selected".
- **Shortcut held a moment longer (Windows):** the selected text is still translated instead of "Nothing selected".
- **No more technical clipboard message after a translation.** When Verso reads a selection by copying, it puts your earlier
  clipboard back quietly; it only tells you, in plain words, if it could not.
- **Translate Screen no longer gets stuck on "Reading the text…" (macOS).** If macOS's text recognition stalls, Verso
  gives up after a few seconds and the next try works; Esc or pressing the shortcut again stops a read at once.
- **Translate Screen no longer loses its result on slow computers (Windows, high display scaling).** The panel was
  sometimes reloaded while it waited for its first paint, which dropped the result; it now waits longer before
  deciding the panel is stuck, and brings the result back if it ever has to reload. A stopped read also no longer
  shows its old "Reading the text…" panel afterwards.
- **Translate Screen keeps Vietnamese accents (macOS)**, and other languages the quick reader does not know: a quick first
  read is corrected a moment later.
- **Settings files saved with a byte-order mark are read again** instead of being reset (Windows, after editing the file
  in PowerShell 5).

## 0.1.14 — 2026-12-16

### Fixed

- **Google translations work again on networks where Google refused them** ("The translation service is
  refusing requests from your network"). Verso now knows several ways to reach Google and moves to the next
  one at once when one is refused.
- **Windows: Translate and Listen read the app you are working in.** Before, after a translation in one app,
  the shortcut could switch back to that app and find nothing selected (VS Code, Excel…). Excel and other
  Office programs also get more time to copy a selected cell.
- **Windows: Translate works in more places**: Command Prompt and PowerShell, the Run box and the taskbar
  search box (when the search box leaves no room, the panel shows the translation). The Translate and Listen
  buttons also appear in classic text boxes such as the old Notepad.
- **Terminals: Translate works again on text selected in Terminal, iTerm2 and Rex**, and the Translate and
  Listen buttons appear there too.
- **Windows: the "Translating…" notice is no longer cut off** at the bottom.
- **Run Setup Again opens Setup on the first try**, and Setup's window is shorter.

### Changed

- **With nothing selected, Translate shows a small "Nothing selected" bubble** with a **Type text** button
  instead of opening the panel by surprise (press the shortcut again to open the panel). While the selection
  is still being read it says "Reading the selection…".
- **The translator pastes newly copied text when it opens**: on by default for new installs; turn it off in
  Setup's last step or **Settings › Shortcuts**. Text that password managers mark as private is never pasted,
  and the panel says "Pasted from the clipboard" when it did.
- **Setup's last step keeps its picture**, and the Translate and Listen buttons stay out of its "Try it now"
  step.
- **Update checks also download a small settings file for the Google route** from the same place as the
  update itself; it holds no information about you (see the privacy notes).

## 0.1.13 — 2026-12-12

### Added

- **A Translate and Listen bar next to your selection (experimental)** on macOS and Windows. It is on by
  default on macOS; on Windows it is off until you turn it on.
  Select text with the mouse and a small bar appears beside it; **Translate** opens the result in place,
  **Listen** reads the text aloud. It is experimental: if something goes wrong, use **Report a Problem**
  in the row. Switch it on or off in **Settings › General › Show Translate and Listen buttons when I select text**
  (Setup's last step has the same switch). On macOS it needs the Accessibility permission. It never reads
  the clipboard and stays away from password fields.
  - Checked in: TextEdit, Safari, Notes, Chrome and Terminal on macOS; Notepad, Edge and Windows Terminal on
    Windows. **Known limitation:** code editors built on Monaco (such as VS Code) do not report their
    selection, so no bar appears there; the shortcuts still work. In Chrome the bar can miss the very first
    selection after the browser starts.
- **A dialog after a crash**: the next time Verso starts it says it stopped unexpectedly and offers to
  open a prefilled issue. Nothing is sent unless you click **Report**, and the report never contains the
  text you translated.

### Changed

- **Bigger Listen and Copy buttons** on the text cards of the popup and the panel (32 × 32), easier to hit.
- **Translating a screen region works on a standard-resolution (1x) display** too.
- **The panel no longer leaves its text field alone on screen** after your Mac wakes from sleep or the
  panel's page stops responding.

### Fixed

- **Screen translate now reads Verso's own Settings window.** Before, a drag over Settings translated the
  window behind it. Settings and Setup stay in the picture; the selection overlay and the panel do not.
- **Settings no longer shows a permanent scroll bar**; the bar appears only while you scroll, like in the
  popup and the panel.
- **Settings can be dragged by its title area** on macOS.
- **The Dock icon follows Settings and Setup** on macOS when "Show in Dock" is off: it appears while one of
  them is open and goes away when the last one closes.
- **Screen translate shows its hint** ("Drag over the text you want to translate") at once, even with the
  pointer over a Verso window, and reads text noticeably sooner on a busy Mac.

## 0.1.12 — 2026-12-09

Verso is now easy to find and to start: a Dock icon, a Setup that goes one step at a time, a guided
permission, and a Settings gear in the panel and popup.

### Changed

- **Verso keeps a Dock icon on macOS** (turn it off in **Settings › General › Show Verso in the Dock**).
  Click it, launch Verso again, or switch to it with Cmd+Tab and the translation panel opens. With the
  icon off, Verso is a menu bar app again, and the panel opens as the quick panel.
- **Starting Verso by hand shows it**: the translation panel opens (Setup first, when it is not finished).
  Starting at login stays silent. On Windows, launching Verso again does the same.
- **Clicking the menu bar or tray icon opens the menu** (it used to open the panel). Choose the old
  behaviour in **Settings › General › Clicking the menu bar icon**.
- **Setup goes one step at a time**: Welcome, Services, Permission (macOS), a **Try it now** step that
  translates a sentence with your own shortcut, then Ready. It ends in the panel, with a short hint.
- **A guide for the permission**: Setup shows a picture of what macOS will ask, then shrinks into a small
  always-on-top guide beside System Settings until the permission is on. **Settings › Permissions** shows
  the same picture.
- **The panel can stay open as Verso's home window** when opened from the Dock, at start or from the
  app menu: it does not close when you click elsewhere, you can drag it, and it remembers where you left
  it. Opened by a shortcut or the tray, it stays the quick panel.
- **A Settings gear in the panel and popup headers**, and a minimal macOS menu (About, Settings…, Window ›
  Translation Panel).
- **Settings on macOS 26 has the floating sidebar** of System Settings, and the sidebar no longer
  collapses.
- **Plainer messages**: every status and failure message says what to do next.
- **Speak is now Listen** (**Nghe** in Vietnamese). In the popup and the panel, each text card has its own
  Copy and Listen buttons (the copy key, Cmd+C or Ctrl+C, is in its tooltip), and Listen turns into Stop while the
  voice is talking. Listen reads the original text in its own
  language, so you hear how it sounds, unless the original is already in your language, in which case it
  reads the translation. Setup's **Try it now** step can read the sample sentence too.
- **The panel opens where you left it**: the panel shortcut reopens it at the place you moved it to, with
  no jump (the centre of the screen is only the first place). The panel header has − and + for the text size,
  only one language list opens at a time, and the result box shows its scroll bar only while it scrolls,
  like the text box above it.
- **The panel and the popup share one layout**: a bar on top (languages or direction, text size, pin,
  Settings, close), each text in its own card with its caption and its own **Copy** and **Listen**
  buttons, and a status line at the bottom. In the panel the two cards are always the same height, and
  the panel is a little taller. Notes, hints, the update offer and failures all appear in the status
  line with an icon instead of between the boxes; the auto-translate mode sits at its right and can still
  be clicked to change. With auto-translate off, a **Translate** button appears under the text you typed.
- **Setup starts with your language and look**: interface language, the language to translate into,
  and the theme and accent as picture tiles (the same tiles are in **Settings › Appearance**).
- **Verso no longer asks to open at login by itself**: the option is off in Setup and you turn it on in the
  last step or in **Settings › General**. macOS may show a notice once that Verso can run in the
  background; if it blocks the item, Settings says where to allow it (System Settings › General › Login
  Items).
- **The panel and the popup show the glass**: on macOS 26 the window background is the same clear glass
  as the sidebar in Settings, and the texts sit on solid capsules and cards that stay readable on any
  background. **Settings › Appearance › Window look** switches to a plain solid window.
- **Listen stops**: the button turns into Stop while Verso reads and back when it ends, a second press
  stops it at once, and hiding the popup or panel stops the voice too. In a pinned popup, Esc only stops
  the voice.
- **A screen capture shows the text it read at once**: the source box is locked while it is read and
  translated, and the status line says "Reading the text…" and "Translating…".
- **The version shows in the menu bar or tray menu** (first line) and in **Settings › About**.
- **When Screen Recording is lost after a reinstall**, Setup asks for it right after Accessibility, and
  **Reset and grant again** is offered for it in Setup and in **Settings › Permissions**.

- **Standard keys in the popup and the panel**: one Esc closes the panel (it used to take two); ⌘C
  (Windows Ctrl+C) copies the translation when nothing is selected, and ⌘− ⌘= ⌘0 change the text size.
  The single-letter keys (`c`, `s`, `p`, `-`, `=`, `0`) are gone; Listen and Pin are their buttons.
- **The clipboard prefill works however the panel opens** (shortcut, menu bar icon, menu, Dock) and pastes
  only text you copied since the last time, so reopening the panel keeps what you typed.
- **The result popup stays against the right edge** of the screen near it, instead of jumping to the
  left of the pointer.
- **One corner size** for the popup, the panel and the "Translating…" pill.

### Fixed

- **Show Verso in the Dock** and **Clicking the menu bar icon** take effect at once (they used to need
  Settings closed or a restart).
- **Closing the result popup no longer opens the panel.**
- **Listen picks the right voice for short text**: English words are read in English, Vietnamese in
  Vietnamese, whatever language you translate into.
- **On Windows, the Alt+Shift shortcuts read the selection in Notepad again**: the Alt key put Notepad
  in its menu mode (or Windows' keyboard-layout switcher took the front) just as the shortcut fired,
  so Verso found nothing selected.
- **Translate screen no longer stops answering** when macOS's text recognition is slow: a faster
  recogniser takes over after a few seconds, and a read that never finishes ends with a message.
- **The macOS download opens again**: the `.dmg` downloaded with a browser was refused by macOS before
  Verso could be installed. Open it, drag Verso to Applications, then follow the first-launch steps in
  the install guide.
- **Setup asks again after reinstalling Verso** when the Accessibility permission is gone and you had
  not chosen **Continue Anyway**. **Settings › About › Run Setup Again** repeats the introduction at any
  time.
- **Switching Light and Dark in Settings** now changes the glass of the sidebar, the panel and the popup
  at once (it used to need a restart).
- **"Still translating…" keeps its one line** in the popup, with the Esc hint after it.
- **Windows no longer scroll or show their background** when you drag inside them.
- **Setup fits small screens**: on a Windows screen with a large scale (for example 150 % on 1440×900) the
  Setup window used to run past the taskbar and hide its Continue button; it now fits, and the theme and
  accent pictures share one row.
- **The permission guide stays on screen** when its help or tip opens beside System Settings: it no
  longer slides under the Dock.

## 0.1.11 — 2026-11-25

Settings now looks like the system's own settings, and updates are shown right in Settings.

### Changed

- **Settings looks like System Settings on macOS and Settings on Windows:** the same text sizes and
  weights in every section, group headings above their boxes, each control on the right of the first line
  of its setting (also when a Vietnamese label wraps), the system's grey buttons at the right end of a row
  or at the bottom right of a box, and coloured section icons in the sidebar on macOS. Setup follows the
  same look, with its button at the bottom right.
- **Updates live in Settings › About:** a red badge on **About** says an update is waiting; About shows
  what is new with **Skip This Version**, **Install on Quit** and **Install Now**, the download progress,
  and when the last check succeeded. **Update available** in the tray opens it. The separate update window
  is gone.

### Fixed

- **The panel and popup stay readable over bright windows on macOS 26.** Liquid Glass could turn light
  behind them while their text stayed light in dark mode; they now keep a surface in the theme's colour,
  with the glass showing softly through.

## 0.1.10 — 2026-11-25

Verso's windows now fit on every display of a Mac with a Retina screen and an external monitor, the
panel is easier to type in, and updates are checked more often.

### Fixed

- **Windows fit on every display.** With a Retina display and an external monitor, the panel, popup,
  Settings and update window could open half their size or with their content cut off after being shown
  on the other display. They now keep their size and show all their content on either display.
- **The panel opens under the icon you click**, on the menu bar of the display you clicked, right below it
  (it could open in the wrong place, or too low on an external display above the built-in one).
- **The update window shows its buttons** again; its bottom row was cut off.
- **Input methods:** panel keys (Enter, Tab, Esc…) no longer act in the middle of a composition, and Verso
  becomes the active app while you type in the panel. With VietTelex, set Verso to **Gạch chân** if
  accents get lost (see Troubleshooting).

### Changed

- **The panel's original text and translation look alike:** same box, same system text size (13 px on
  macOS, 14 px on Windows), scaled together by the text size buttons.
- **A status bar at the bottom of the panel and popup:** **Copy** and **Speak** with their keys on the left;
  on the right, what applies now — in the panel the automatic-translation mode (click to switch), in the
  popup the Esc key. Engines are shown by name (Google, Microsoft), and Verso no longer reports that one
  service answered after another failed.
- **Translate as you type** in **Settings › Popup & panel**: Fast, **Slow** (the default: fewer requests,
  so the free services make you wait less often) or Off (press Enter). Enter always translates at once.
- **Update checks** run about every 4 hours (they were daily and could slip while the Mac slept); a failed
  check is tried again after 30 minutes.

## 0.1.9 — 2026-11-25

Screen translation now shows its result in the translation panel, where you can correct the text, and
the panel, Settings and popup are tidied up.

### Changed

- **Screen translation opens the translation panel.** After you drag around some text, the panel opens next
  to the area with the text Verso read, already being translated. Fix a misread word and the translation
  follows; **Copy** and **Speak** work as usual, and **Esc** returns you to the app you were in. Closing
  the panel while the text is still being read cancels the translation: nothing is sent.
- **The panel opens where you would look for it:** under the tray icon when you click it, upper-centre of
  the screen for `⌥⇧T`, and beside the selected area for a screen result.
- **Screen translation options moved into the existing sections:** the switch and recognition language are
  in **General**, the shortcut is in **Shortcuts**, and the Screen Recording grant stays in **Permissions**.
- The Accessibility and Screen Recording rows in **Permissions** line up with every other setting.

### Added

- A **Copy** button on the original text in the panel.

### Fixed

- The selection popup no longer flashes the previous translation when it opens, and no longer jumps
  between "Translating…" and the result.
- On Windows, screen translation found no text when you selected a single line closely (the picture was
  too thin for the system's recogniser). It now reads thin selections as well as larger ones.

## 0.1.8 — 2026-11-23

Verso can now translate text on the screen that cannot be selected, and the update window and Permissions
list are fixed up.

### Added

- **Screen translation** (optional, off by default): press `⌥⇧X` / `Alt+Shift+X`, drag around some text, and
  the translation appears next to it, with its engine and a Copy and Speak button. The picture is read in
  memory by the system's recogniser (Vision on macOS 14+, Windows OCR on Windows) and is never saved or sent
  anywhere. Turn it on, change its shortcut or choose the recognition language in **Settings › Screen
  translation**; the tray menu gains **Translate Screen Region** while it is on. On macOS it needs the
  **Screen Recording** permission, which Verso guides you through (macOS may ask to quit and reopen Verso).
- **Settings › Permissions** now lists each permission as its own row that switches to "granted" by itself.

### Fixed

- The update progress bar stayed near 0 % while a download ran. It now follows the real download (and shows
  a moving bar when the size is unknown), reaches 100 % before "installing", and the update window is as tall
  as its content instead of leaving an empty area.
- The tray icon is larger and easier to see in the menu bar and taskbar.

## 0.1.7 — 2026-11-22

When an update leaves macOS no longer trusting Verso, setup says so and fixes it with one click; Settings
looks the same however it is opened, and several Windows focus problems are gone.

### Changed

- When an update leaves macOS no longer trusting Verso for Accessibility, the setup window now says the
  update is the reason and offers **Reset and grant again**: it clears Verso's old entry and asks again,
  so you only choose **Open System Settings** in the dialog and switch Verso on. The window notices the
  permission within a second, without a restart.

### Fixed

- Settings opened with `⌘,` from the popup or the quick panel (or from an engine error's **Change engine
  order** button) showed a transparent sidebar on macOS; it now looks the same however it is opened.
- With **Settings › Appearance › Theme** set to Light or Dark against the opposite system setting, the
  Settings sidebar and the quick panel kept the system's shade behind Verso's text on macOS; they now
  follow Verso's choice, from the first frame and when the theme is changed.
- On macOS 26 the popup's glass could take the shade of the window behind it and leave the translation
  hard to read; it now keeps a light or dark tint that matches the theme.
- On Windows, `Ctrl+,` from the popup could open Settings behind the app you were reading; the popup now
  stays until Settings is on screen and Settings keeps the focus.
- On Windows, clicking the tray icon again after closing the quick panel could show nothing: the panel
  opened and closed itself as its translation arrived. It now stays open.
- The install and troubleshooting guides no longer describe the macOS build as ad-hoc signed.

## 0.1.6 — 2026-11-21

Verso now behaves like a menu-bar app, uses less memory when idle, and checks for updates inside
**Settings › About**.

### Changed

- Verso lives in the menu bar (the notification area on Windows). It shows a Dock icon and a Cmd+Tab
  entry (a taskbar button and an Alt+Tab entry on Windows) only while setup, Settings or the update window
  is open.
- Only one main window at a time: while setup is open, Settings, the update window, the popup and the
  quick panel wait until it is finished. The update window can still open next to Settings.
- **Check for Updates…** checks right in **Settings › About**: it says when you already have the newest
  version or when the update service cannot be reached, and opens the update window only when there is a
  new version to install. The check gives up after 15 seconds instead of waiting much longer offline.
- The quick panel is created the first time you open it, which saves memory while Verso is idle; that
  first opening can take a moment longer.
- With the Vietnamese interface, language names, the tray menu, the tray tooltip and window titles are
  in Vietnamese too.
- The links in **Settings › About** open the public `verso-translate` repository; **Terms** opens the
  terms of use and a **Privacy** link was added.
- The key list in **Settings › Popup & panel** includes `⌘,` / `Ctrl+,` (Settings).
- The shortcut recorder names only the modifier keys of your system.
- The tray mark is taller with a bolder V, so it is easier to read in the menu bar and the notification
  area.

### Fixed

- The warning and success colours are slightly darker in the light theme, so their text is easier to read.
- `Ctrl+,` in the result popup on Windows opens Settings in front of the app you were using, not behind it.
- Release notes in the update window keep a long bullet together instead of splitting it.

## 0.1.5 — 2026-11-20

Polish for first-run setup, Settings and the quick panel, after trying 0.1.4 on a Mac.

### Added

- A theme choice (System, Light, Dark) on the first step of setup; it applies at once.
- Key hints in the quick panel footer: `↵` Translate, `Esc` Back or Close, `⇥` Swap and `⌘,` Settings. The
  keys that work in the current focus are highlighted. The result popup shows `Esc` Close.
- `Cmd+,` (`Ctrl+,` on Windows) opens Settings from the popup and the quick panel.

### Changed

- A missing Accessibility permission is shown as an amber warning with an icon, in setup and in
  **Settings › Permissions**; a granted one as a green badge.
- First-run setup fits its window without a scrollbar, and its main buttons have an arrow that slides on hover.
- The quick panel has more even spacing between its parts.
- The empty **Modules** section is gone from Settings.

### Fixed

- With the Settings sidebar collapsed on macOS, the toggle no longer sits under the window buttons.

## 0.1.4 — 2026-11-20

A refreshed interface: a new logo, a settings window, and a faster way to translate and listen.

### Added

- A settings window with a grouped sidebar and cards, a shortcut recorder, and an **About** section.
- A small status tooltip and a result popup that appear next to the selection; **Speak** reads the selection
  aloud, and the quick panel can prefill from the clipboard.
- A colour choice in **Settings › Appearance**: the Verso teal or your system accent.
- An update window that shows the release notes and lets you skip or install.
- The tray icon opens the quick panel on a click; the menu (with Settings) is on a right click.
- A stepped first run that walks through the permission and the shortcuts.

### Changed

- A new Verso logo for the app and the tray.
- New installs use `Alt+Shift+Z` (Translate), `Alt+Shift+S` (Speak) and `Alt+Shift+T` (quick panel; it was
  `Alt+Shift+Cmd+T` on macOS and `Ctrl+Alt+Shift+T` on Windows). Updates never change a shortcut you saved;
  **Settings › Shortcuts** has a reset to the new defaults.
- Pressing Translate while the quick panel is open now closes the panel instead of doing nothing.

### Fixed

- The result popup now takes keys on macOS without taking focus away from the app you are reading.
- Closing the popup no longer crashes on macOS 26.
- On Windows the quick panel stays open when Translate finds no selection, and the selects in Settings no
  longer clip their text.
- Language and text size changes apply at once in the popup and the panel.

## 0.1.3 — 2026-11-13

The permission step also opens for upgrades from 0.1.0 and 0.1.1.

### Fixed

- Upgrading from a build that predates the version check now opens the guided Accessibility step at startup
  when the grant is missing, instead of waiting for the first failed capture.

## 0.1.2 — 2026-11-13

Stable signing identity for the preview.

### Changed

- macOS builds are signed with the same code-signing identity on every release, so the Accessibility
  permission now survives updates. Upgrading from 0.1.0 or 0.1.1 asks for it once more, and Verso opens the
  guided permission step itself.

## 0.1.1 — 2026-11-11

Update-path verification release. No feature changes.

### Notes

- Confirms that 0.1.0 finds, verifies and installs a newer signed build, and that a tampered manifest is
  refused without touching the installed version.

## 0.1.0 — 2026-11-10

First public release for macOS and Windows. The builds are not code-signed yet.

### Added

- Translate the selected text with a global shortcut (default `Alt+Shift+T`), shown in a popup that can
  copy the result, speak it and expand.
- Quick input panel (default `Alt+Shift+Cmd+T` on macOS, `Ctrl+Alt+Shift+T` on Windows) for text typed
  directly into Verso.
- Google and Microsoft (Bing) engines, with automatic fallback when one fails, and an engine-order
  setting.
- Menu bar / notification-area icon with a busy state, an About surface and a two-step onboarding.
- English and Vietnamese interface, light and dark themes.
- Installers: macOS dmg for Apple Silicon and Intel, Windows x64 NSIS setup.
- Self-update: a daily check you can turn off, **Check now**, and a signed download that is verified
  before it replaces the installed version.
- **Report a problem…** from the tray or About, with the version, OS, engine order and log tail prefilled
  into the public issue form; **Copy diagnostics** for the full redacted log.

### Notes

- Builds are unsigned for now: macOS shows the first-launch warning and Windows SmartScreen asks for
  confirmation. `INSTALL.md` walks through both.
- On macOS, Verso needs the Accessibility permission before it can read the selected text.
