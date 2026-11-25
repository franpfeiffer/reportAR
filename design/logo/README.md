# Logo

- `logo.svg`: full-bleed app icon (App Store, Play Store, iOS `AppIcon.png`, `app/apple-icon.png`).
- `mark.svg`: rounded tile without center lines, for small sizes (in-app brand mark, `app/icon.svg`, `favicon.ico`).
- `gen.py`: builds both SVGs and the Android vector drawables (`ic_launcher_*`, `brand_mark`) from one geometry.

```sh
python3 gen.py
rsvg-convert -w 1024 logo.svg | magick - -alpha off AppIcon.png
```
