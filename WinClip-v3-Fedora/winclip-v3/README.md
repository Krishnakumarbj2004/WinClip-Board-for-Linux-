# WinClip — Windows-Style Clipboard for Linux

WinClip is a lightweight, Windows 11-inspired clipboard history application for Fedora Linux running GNOME. It brings the familiar **Win + V** clipboard experience to Linux, with a modern interface and a Windows-style application icon.

## Features

- Windows-style clipboard history interface.
- Super + V (Win + V) global keyboard shortcut.
- Automatic clipboard history capture.
- Text, HTML and supported image clipboard history.
- Automatic pasting into the previously focused application.
- Pin, unpin and delete clipboard entries.
- Clear all unpinned clipboard entries.
- Retain pinned entries across restarts.
- Automatic light and dark theme support.
- Keyboard and mouse navigation.
- Stores up to 25 clipboard entries.
- Native GNOME integration with no Electron dependencies.
- Completely offline, with no telemetry or cloud services.

## System Requirements

| Requirement | Supported |
|---|---|
| Operating system | Fedora Linux 45 |
| Desktop environment | GNOME Shell 51 |
| Display server | Wayland / X11 (X11 not live-tested) |
| Root privileges | Not required |
| Internet connection | Not required after installation |

Other Linux distributions and GNOME versions are not officially supported in this release.

## Installation

### Method 1 — Download ZIP

1. Visit the GitHub repository.
2. Click the green **Code** button.
3. Select **Download ZIP**.
4. Extract the downloaded ZIP file.
5. Open a terminal inside the extracted folder containing `install.sh`.
6. Run:

```bash
bash install.sh
```

7. Log out and log back in.
8. Enable the extension if it is not already enabled:

```bash
gnome-extensions enable winclip@local.desktop
```

Press **Super + V** to open your clipboard history.

**Note:** Do not run the installer using sudo.

### Method 2 — Clone using Git

```bash
git clone https://github.com/YOUR_USERNAME/WinClip.git
cd WinClip
bash install.sh
```

Log out and log back in after installation.

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| Win + V | Open clipboard history |
| Ctrl + C | Copy |
| Ctrl + X | Cut |
| Ctrl + V | Paste |
| Up / Down Arrow | Navigate clipboard history |
| Enter | Select and paste an entry |
| Esc | Close clipboard history |

## Updating

Navigate to the cloned repository and run:

```bash
git pull
bash install.sh
```

Log out and log back in to load the updated version. Existing pinned clipboard entries are preserved.

## Uninstallation

To uninstall WinClip:

```bash
bash ~/.local/share/winclip-app/uninstall.sh
```

To uninstall WinClip and permanently remove its stored clipboard history:

```bash
bash ~/.local/share/winclip-app/uninstall.sh --purge
```

## Troubleshooting

If WinClip does not open, check the extension status:

```bash
gnome-extensions info winclip@local.desktop
```

Check for application errors:

```bash
journalctl -b _COMM=gnome-shell --no-pager | grep -i winclip | tail -n 40
```

If automatic pasting fails in a particular application, select the clipboard entry and manually press Ctrl + V.

When reporting an issue, include your Fedora version, GNOME Shell version, session type and relevant error logs.

## Privacy and Security

WinClip operates entirely on your local machine. Clipboard data is never transmitted to external servers.

Unpinned clipboard history is temporary, while pinned entries are stored locally with restricted file permissions. Pinned entries are not encrypted. Avoid pinning passwords, authentication tokens or other sensitive information.

## Development Status

WinClip is currently under active development. Automated tests cover clipboard history management and simulated paste behaviour. Compatibility and automatic pasting may vary across desktop sessions and applications.

## Contributions

Contributions, feature requests, bug reports and suggestions are welcome. Feel free to open an issue or submit a pull request.

## Disclaimer

WinClip is an independent, Windows-inspired open-source project. It is not affiliated with, endorsed by or developed by Microsoft.






# Version 1.2 / GNOME extension version 3

See GNOME51-UPDATE.txt for current changes and test limitations. After install, log out and back in. Test from a focused text editor rather than the launcher. Pinned history is preserved.

# GNOME Shell 51 update

This version targets GNOME Shell 51 only. See GNOME51-UPDATE.txt for update instructions. The original overview below describes WinClip features; live GNOME 51 integration has not been tested.

# WinClip 1.0 — Windows-inspired clipboard history for Fedora GNOME

A local GNOME Shell extension plus a desktop application launcher and original Windows-style clipboard icon. Not affiliated with Microsoft. The panel is inspired by Windows 11, not a pixel-identical copy.

## Install on Fedora (GNOME, Wayland or X11)

Extract the ZIP, open a terminal inside `winclip`, and run:

```bash
bash install.sh
```

Do not use sudo. The installer declares compatibility with GNOME Shell 45–51; live compatibility has not been verified. If `gnome-extensions enable` fails because GNOME hasn't registered a new extension, log out and log in, then run:

```bash
gnome-extensions enable winclip@local.desktop
```

Search for **WinClip** in the app grid or use **Super+V** (the Windows-logo key). The installer removes only Win+V from GNOME's notification tray binding and retains other bindings (typically Win+M). It saves and restores the previous binding on uninstall if it has not changed. Other extensions or custom shortcuts can conflict; disable those manually if needed. If GNOME reports an error, see the troubleshooting section.

## Features and behavior

- Ctrl+C / Ctrl+X work normally, Win+V opens history, Ctrl+V pastes current clipboard.
- Click an item or use arrows and Enter; Esc or click outside dismisses. A virtual keyboard attempts Ctrl+V in the previously focused window, or Ctrl+Shift+V in recognized terminal applications. If target focus changed or a modifier remains held, it does not inject keys. You can always use the app's own Paste command after selection.
- Last 25 entries, maximum 4 MiB combined data per item, duplicate detection, oldest unpinned eviction. Clear all removes unpinned history, not the current system clipboard. Pin/Unpin/Delete per item. All pinned means new copies are not added to history until space is freed.
- Plain text and Unicode; when HTML is offered, retain it alongside text within the size cap. Normal selection pastes plain text; the HTML action restores HTML alone (target app must support it). Supported image MIME types: PNG, JPEG, BMP. File-copy targets and unknown formats are ignored. Image thumbnails use GNOME's icon renderer.
- Light/dark theme follows GNOME's color scheme. Popup near mouse, clamped to current monitor. Custom app-grid icon.
- History is session-only except pinned items (`~/.local/share/winclip/pinned.json` by default, private file permissions). Clipboard is captured when the extension is enabled, including the initial clipboard. No network, no cloud sync, no Microsoft account. Password-manager hints are ignored when exposed, but secrets copied without a hint may still appear. Pinned data is not encrypted. No capture or popup while locked; GNOME extension lifecycle may still clear unpinned items on lock depending on shell configuration.
- Not a full Windows emoji/GIF/symbol picker, cross-device clipboard or Windows Settings integration. No exact caret tracking or Fluent/Mica rendering. Cut files are not retained. Auto-paste behavior varies by app and input configuration.

## Disable / uninstall

```bash
gnome-extensions disable winclip@local.desktop
bash ~/.local/share/winclip-app/uninstall.sh
# Or to remove pinned data too:
# bash ~/.local/share/winclip-app/uninstall.sh --purge
```

Paths change if XDG_DATA_HOME is customized. Uninstall restores the saved tray shortcut unless changed separately. Disable alone does not restore the shortcut.

## Troubleshooting / manual integration checks

```bash
gnome-shell --version
gnome-extensions info winclip@local.desktop
journalctl --user -b --no-pager | grep -iE 'winclip|winclip@local.desktop' | tail -50
```

1. Copy three different strings in a text editor; Win+V should list newest first.
2. Arrow down, Enter; the earlier string should paste into the editor. If not, press Ctrl+V manually. Try a browser and terminal as well.
3. Copy a small screenshot; confirm its thumbnail and paste into an image editor.
4. Pin an item; clear all; the pinned item should remain. Delete it; verify removal.
5. Pin another item, log out/in; verify that only pinned history is restored (plus current clipboard if any).
6. Switch GNOME color scheme, reopen panel. Search for WinClip in app grid; verify icon and launch.
7. Lock screen and confirm no history UI is available. Uninstall and confirm notification shortcut restored.

To turn off key injection (selecting still restores the clipboard):

```bash
gsettings --schemadir "${XDG_DATA_HOME:-$HOME/.local/share}/gnome-shell/extensions/winclip@local.desktop/schemas" set org.gnome.shell.extensions.winclip auto-paste false
```

## Developer tests

Node.js 22 was used for the independent history-engine tests (`node --test tests/*.test.js`). See TEST-RESULTS.txt. Shell syntax, schema compilation and icon validation were checked. The build environment has no GNOME Shell or GJS, so this is a source-tested build, not a certified or live-tested Fedora application. Live UI/Wayland behavior must be verified on the target machine.
