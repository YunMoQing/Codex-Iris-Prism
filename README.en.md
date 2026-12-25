# Iris Prism · Twin Dragons for Codex

[简体中文](README.md) · [Changelog](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md) · [Privacy](PRIVACY.md)

**v1.4.5 · Light themes refreshed**

Warm White and Cool Daylight now keep text legible on attached messages. The conversation header matches the page and the sidebar tint fades smoothly into the list.

![Warm White and Cool Daylight side by side](images/light-145.png)

A community skin for Codex on Windows 10 / 11 x64. Choose one of four palettes, move two pixel dragons around the composer, and check context usage without leaving the conversation. The interface is in Chinese.

**[Download v1.4.5 for Windows x64](https://github.com/YunMoQing/Codex-Iris-Prism/releases/download/v1.4.5/IrisPrism-1.4.5-Win-x64.exe)** · [ZIP with installer and source](https://github.com/YunMoQing/Codex-Iris-Prism/releases/download/v1.4.5/IrisPrism-1.4.5-Share.zip) · [SHA-256 checksums](https://github.com/YunMoQing/Codex-Iris-Prism/releases/download/v1.4.5/SHA256SUMS.txt)

[View Warm White](images/album.png) · [View Cool Daylight](images/daylight.png)

### Install or upgrade

1. Install and run the Codex desktop client once. Save your work, then quit Codex and any Tweaks launchers from the system tray.
2. Download one package above. Extract the ZIP fully if you chose it. The installer is unsigned. Verify its origin and compare the SHA-256 value before running it. The installer keeps the existing Codex appearance by default.
3. Review the local statistics permission prompt yourself. Declining closes the skin launcher for this session and leaves Codex open.
4. Use **Codex 双龙版** on your desktop each time. The original shortcut is preserved. Open settings with **Alt + Shift + I** or right-click a dragon.

The first v1.4.5 installation can migrate preferences from a recognized standalone v1.4.4 installation. A matching desktop shortcut is backed up as **Codex 双龙版 (1.4.4)**. Authorization is requested again. To roll back, quit both the launcher and Codex before opening the older shortcut. To uninstall v1.4.5, remove its shortcut and `%LOCALAPPDATA%\IrisPrism\Twin145` after quitting. Keep your personal `.codex` directory.

### What changed in v1.4.5

Light themes now keep message text readable, match the conversation header to the canvas, and avoid an abrupt sidebar tint. The last section of settings lets you generate a preset, paste and apply a preset, or undo the last import. It also indicates whether the current page exposes a composer and a model button. Presets exclude usage switches and local records.

![Context meter showing sample data](images/usage.png)

### Local data and compatibility

The installer bundles Codex Tweaks 3.5.13 and a private Node.js 24.21.0 runtime. The launcher uses a local debugging connection. With permission, the statistics module reads token usage events from local Codex session files and stores preferences locally. It does not upload those records. Speed is an estimate that includes waits. A “最近活跃” label can refer to a different active thread. The skin cannot increase quotas or unlock models.

Preview images use sample data. We tested the installer in an isolated directory and the renderer against offline fixtures. Selectors were checked against Windows client 26.1218.6710.0. Other builds may differ. [Report a problem](https://github.com/YunMoQing/Codex-Iris-Prism/issues/new/choose) with redacted screenshots only.

Independent project, unaffiliated with OpenAI. Codex itself is not included. Original code is under [MIT](LICENSE). [Third-party licenses](Licenses/) apply to bundled components.
