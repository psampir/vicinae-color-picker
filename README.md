<p align="left">
  <img src="assets/extension_icon.png" width="96" height="96" alt="Vicinae Color Picker icon">
</p>

# Vicinae Color Picker

Screen color picker extension for the Vicinae launcher on Wayland.

## What it does

- Picks any pixel on screen
- Copies the hex value to the clipboard
- Keeps a searchable color history

## Requirements

- Vicinae >= 0.19.0
- A wlroots-based Wayland compositor implementing `zwlr_layer_shell_v1`, such as Hyprland, Sway or River
- `grim`
- `slurp`
- `ImageMagick`

Region selection is done with `slurp`, which relies on `zwlr_layer_shell_v1`. Mutter (GNOME) and KWin (KDE Plasma) do not implement that protocol for region selection, so the extension does not work there.

## Install

Install the runtime dependencies for your distribution:

```bash
# Arch Linux
sudo pacman -S grim slurp imagemagick

# Fedora
sudo dnf install grim slurp ImageMagick

# Debian / Ubuntu
sudo apt install grim slurp imagemagick

# NixOS
nix-shell -p grim slurp imagemagick
```

### Release archive

Download `color-picker-vicinae-v*.tar.gz` from [GitHub Releases](https://github.com/psampir/vicinae-color-picker/releases), then:

```bash
tar -xzf color-picker-vicinae-v*.tar.gz
cp -r color-picker ~/.local/share/vicinae/extensions/
```

Reopen the Vicinae window to load the extension.

### From source

```bash
git clone https://github.com/psampir/vicinae-color-picker.git
cd vicinae-color-picker
npm install
npm run build
```

The build installs the extension to `~/.local/share/vicinae/extensions/color-picker`.

## Usage

1. Open the Vicinae launcher.
2. Search for "Color Picker".
3. Run "Pick Color from Screen".
4. Click any pixel on the screen.
5. The hex value is copied to the clipboard and added to the history.

Select a history entry to copy its hex or RGB value again. The history size is set in the extension preferences.

## Development

```bash
npm install     # install dependencies
npm run dev     # development mode with hot reload
npm run build   # build production bundle
npm run lint    # lint
```

## License

MIT; see [LICENSE](LICENSE).
