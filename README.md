<p align="center">
  <img src="assets/extension_icon.png" width="128" height="128" alt="Color Picker Icon">
</p>

# Color Picker - Vicinae Extension

Pick any color from your screen and copy as hex to clipboard.

## Features

- 🎨 Pick colors from anywhere on your screen
- 📋 Automatically copy hex value to clipboard
- 🕐 View color history
- 🌊 Works on **all Wayland compositors** (GNOME, KDE, Sway, Hyprland, River, etc.)

## Installation

### Option 1: Download Release (Easiest)

1. Download the latest release from [GitHub Releases](https://github.com/psampir/color-picker-vicinae/releases)
2. Extract the archive
   ```bash
   tar -xzf color-picker-vicinae-v*.tar.gz
   ```
3. Copy the `color-picker` folder to `~/.local/share/vicinae/extensions/`
   ```bash
   cp -r color-picker ~/.local/share/vicinae/extensions/
   ```
4. Reopen Vicinae (close and open the window)

### Option 2: Build from Source

1. Clone the repository
   ```bash
   git clone https://github.com/psampir/color-picker-vicinae.git
   cd color-picker-vicinae
   ```
2. Install dependencies and build
   ```bash
   npm install
   npm run build
   ```
3. The extension is automatically installed to `~/.local/share/vicinae/extensions/color-picker`

### Prerequisites (Required for both options)

This extension requires the following tools to be installed:

```bash
# Arch Linux / CachyOS
sudo pacman -S grim slurp imagemagick

# Fedora
sudo dnf install grim slurp ImageMagick

# Ubuntu/Debian
sudo apt install grim slurp imagemagick

# NixOS
nix-shell -p grim slurp imagemagick
```

**Note:** These system tools are required for the extension to work, regardless of installation method.

## Usage

1. Open Vicinae launcher
2. Type "Color Picker" or use the shortcut
3. Click on "Pick Color from Screen"
4. Click on any pixel on your screen
5. The hex value is automatically copied to your clipboard

## Development

```bash
# Install dependencies
npm install

# Development mode with hot reload
npm run dev

# Build production bundle
npm run build

# Lint
npm run lint
```

## Requirements

- Vicinae >= 0.19.0
- **Wayland compositor** (GNOME Wayland, KDE Plasma Wayland, Sway, Hyprland, River, etc.)
- grim (universal Wayland screenshot tool)
- slurp (universal Wayland region selector)
- ImageMagick (color extraction)

## Why grim + slurp?

These are **universal Wayland tools** that work across all Wayland compositors, not tied to any specific DE or WM. This ensures maximum compatibility.

## License

MIT
