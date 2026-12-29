# Privacy

Verso has no account, no analytics and no telemetry. This page states exactly what leaves your device.

## What is sent, and to whom

When you translate, Verso sends **the text you asked it to translate** — the current selection, or what you
typed in the quick panel — to the translation service that answers:

| Engine | Service | Endpoint |
|---|---|---|
| Google | Google Translate (public web endpoint, no API key) | `translate.googleapis.com` |
| Microsoft | Microsoft Translator through Bing (public web endpoint) | `www.bing.com` |

Nothing else is sent: no device or user identifier, no clipboard history, no settings, no usage data. With
both engines enabled, Verso tries the first in your engine order and sends the text to the second only when
the first fails; the popup says when a fallback answered.

The services handle the text under their own policies:

- Google: <https://policies.google.com/privacy>
- Microsoft: <https://privacy.microsoft.com/privacystatement>

If you turn an engine off in **Settings › Engines**, Verso never contacts it.

## The clipboard

Verso reads the selection directly through the system accessibility interfaces whenever it can. When an app
does not expose its selection that way, Verso may copy it with a simulated copy, read the clipboard and put
the previous clipboard contents back. If some rich formats cannot be restored, the popup says so. Verso does
not keep a clipboard history and does not send the clipboard anywhere else.

**Copy** in the popup and the panel writes the translation to the clipboard. With **When the panel
opens, paste new clipboard text and translate** on, Verso reads the clipboard once each time the translation panel
opens. New text is pasted into the panel and translated, so it goes to the translation service like text you
type. Text that a password manager marks as private is never pasted. Verso keeps only a fingerprint of the last
pasted text in memory, to avoid pasting it twice. The option is on for new installs, and stays off if you updated
from a version that did not have it on; turn it on or off in **Settings › Shortcuts**. Those are the only other
clipboard uses.

## The screen

Translate Screen (optional, off until you turn it on) reads the screen only when you start it: the shortcut,
the menu, a button or Setup's **Try it**. Verso takes no picture of the screen at start, on a timer, while the
picker waits hidden, or to check the permission. The picture stays in memory, is read on your computer and is
dropped after the read; it never leaves your device and is never saved. Only the recognised text goes to the
translation service, as above.

On macOS, the system reminds you from time to time that Verso can read the screen (Verso cannot switch that
notice off). Verso reads it only when you use Translate Screen.

## What stays on your device

- Settings: `~/Library/Application Support/app.versotranslate/settings.json` (macOS) or
  `%APPDATA%\app.versotranslate\settings.json` (Windows).
- Logs: `~/Library/Logs/app.versotranslate/verso.log` (macOS) or
  `%LOCALAPPDATA%\app.versotranslate\logs\verso.log` (Windows). At the default level the logs record engine
  ids, counts, timings and error kinds. Translated text and request URLs are never written at that level;
  the debug level can include redacted request URLs, never the text itself.

- History, only if you turn it on (**Settings › General › Keep a History of Translations**, off by default):
  `~/Library/Application Support/app.versotranslate/history.sqlite` (macOS) or
  `%APPDATA%\app.versotranslate\history.sqlite` (Windows). It holds the texts you translated and their
  translations, up to 5,000 plus the ones you star, and is never sent anywhere. You can delete one entry or clear
  everything. Turning History off asks whether to keep or delete what was saved.

While History is off, no translation is written to disk. To answer a repeated text at once, Verso keeps up to 500
recent results in memory, for at most 7 days and only until you quit. While History is on, these results are also
kept in the history file, for the same 7 days.

Uninstalling removes the application; the settings, log and history files above can be deleted by hand.

## The website

This section is about the web page <https://apps.ngoclb.com/verso-translate/>, not the app. The page uses Google
Analytics to count visits and clicks (for example, which download button was pressed). Google receives what
any website visit shows, such as your IP address, browser and the page you came from, and sets a cookie to
tell visits apart; for visitors in the EEA, the United Kingdom and Switzerland it sets none. Advertising features
are off. The page also loads a badge picture from `unikorn.vn`. Downloading and using Verso does not depend on
any of this: a content blocker can stop both.

## Telemetry setting

No version of Verso sends telemetry. Older settings files may contain a `telemetry_opt_in` flag; the app
ignores it and writes it back as `false`.

## Update checks

The first launch offers **Check for updates automatically**, pre-checked, with an explanation of the
request. Leave it on and Verso asks `github.com` for one file, `stable.json` (the update information and the settings for its Google route), about 30 seconds after setup
finishes and then about every 4 hours (again 30 minutes after a failed check); turn it off (in the introduction or later in **Settings › About**) and Verso
makes no update request at all. The request is an ordinary HTTPS download of a public file: it carries no
text, no selection, no clipboard content, no settings and no identifier. GitHub sees what it sees for any
public download (an IP address and a user agent), under its own policy:
<https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement>.

When update checks are on, or when you choose **Check for Updates…**, Verso reads the Google route settings from that same file, so there is no second request; they hold no information about you.

**Check for Updates…** in Settings asks even when the automatic checks are off, because you asked for it.

An offered update is downloaded only when you choose **Install Now** or **Install on Quit**. The download is verified against the
public key built into the app, and only a matching, newer, signed release is applied; a failed check
leaves the installed version untouched.

## Reporting a problem

**Report a problem…** (tray menu, or Settings › About) opens the public issue form in your browser with the
version, the operating system, the engine order and the last lines of the log already filled in. The app
does not send anything itself: you see the form, can edit or clear every field, and choose whether to
submit it on GitHub.

The log text is shortened so the address stays under 6,000 characters, and your home directory is
replaced with `~` before it is placed in the address. Translated text, selected text, clipboard contents
and API keys are never included. **Copy diagnostics** puts a fuller text (the same information plus the
full redacted log, up to 200 KB) on the clipboard for you to review and paste; check it before you post.

Security problems go through [SECURITY.md](SECURITY.md), never a public issue.
