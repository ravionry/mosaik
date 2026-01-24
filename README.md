
# mosaik

**mosaik** is a browser-based LEGO mosaic generator that converts images into build-ready LEGO mosaics using real LEGO color palettes. It supports interactive cropping, grid-based rendering, multiple visual modes, and exports for images, parts lists, and printable PDF instructions.

---

## Features

* Image upload with interactive square cropping
* Adjustable baseplate sizes (e.g. 10×10, 32×32, 48×48)
* Color quantization using real LEGO color palettes
* Dual render modes:

  * **Tile** view (flat pixel-style)
  * **Stud** view (LEGO stud visualization)
* Export options:

  * High-resolution mosaic image
  * LEGO parts list (copy to clipboard)
  * Printable step-by-step PDF instructions (quadrant-based)
* Fully client-side (no backend required)

---

## How It Works

1. **Image Load & Crop**

   * The user uploads an image and selects a square crop area using a canvas-based interface.

2. **Resize & Grid Mapping**

   * The cropped image is resized to the selected baseplate grid size.

3. **Color Quantization**

   * Pixels are first mapped to a photo-optimized LEGO palette for visual accuracy.
   * They are then quantized again to real LEGO colors with IDs for buildability.

4. **Rendering**

   * The mosaic is rendered on a canvas in either tile or stud mode.

5. **Export**

   * The app can generate:

     * A final mosaic image
     * A color-sorted parts list
     * A multi-page PDF with numbered build instructions per quadrant

---

## Project Structure

```
mosaik/
├─ core/
│  ├─ colorQuantization.js   # Maps pixels to LEGO color palettes
│  ├─ crop.js                # Crop logic and helpers
│  ├─ draw.js                # Canvas rendering (tiles & studs)
│  ├─ imageLoader.js         # Image loading utilities
│  ├─ legoColors.js          # LEGO color definitions & palettes
│  └─ resize.js              # Image resizing logic
│
├─ utils/
│  ├─ dom.js                 # DOM helpers
│  └─ math.js                # Math utilities
│
├─ index_files/
│  ├─ filesaver.js.download  # Third-party dependency
│  ├─ main.js.download
│  └─ style.css
│
├─ index.html                # App entry point
├─ main.js                   # Application state & event handling
├─ style.css                 # UI styling
├─ site.webmanifest
├─ favicon.ico
└─ README.md
```

---

## Tech Stack

* Vanilla JavaScript (ES modules)
* HTML5 Canvas
* CSS (custom design system)
* jsPDF (for PDF instruction export)

---

## Usage

1. Open `index.html` in a modern browser
2. Upload an image
3. Crop the image to a square
4. Select baseplate size and view mode
5. Export the mosaic image, parts list, or PDF instructions

No build step or server setup required.

---

## Notes

* This project is **not affiliated with LEGO®**.
* LEGO® is a trademark of the LEGO Group.
* Designed for educational, hobbyist, and personal use.

