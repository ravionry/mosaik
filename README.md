<div align="center">

# mosaik

**Turn any image into a buildable brick mosaic.**

A browser-based LEGO® mosaic editor that transforms photographs and artwork into pixel-perfect designs, complete with color-matched pieces and printable building instructions.

[**Launch mosaik ↗**](https://mosaik-6m2.pages.dev/)

![Version](https://img.shields.io/badge/version-0.4.0-252525?style=flat-square)
![Platform](https://img.shields.io/badge/platform-Web-F2CD37?style=flat-square)
![Hosting](https://img.shields.io/badge/hosted_on-Cloudflare_Pages-F38020?style=flat-square&logo=cloudflare&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

</div>

---

## From pixels to pieces

mosaik bridges the gap between digital pixel art and physical brick building. Upload an image, choose your mosaic size and palette, and generate a design using cataloged colors of 1×1 round plates. No manual color counting or grid drawing required.

### Features

| Feature | What it does |
| --- | --- |
| Image cropping | Interactive square crop with keyboard and touch controls |
| Mosaic sizes | 10 × 10, 32 × 32, and 48 × 48 studs |
| Perceptual color matching | OKLab-based matching with area-average image downsampling |
| Color palettes | Full color, Extended color, Essential, and Grayscale |
| Optional dithering | Floyd–Steinberg error diffusion for smoother tonal transitions |
| Live preview | Switch between tile and stud views |
| Parts inventory | Automatically count plates by color and BrickLink ID |
| Building instructions | Printable six-page PDF with an overview, master inventory, and four numbered quadrants |
| BrickLink export | Wanted List XML for sourcing pieces |
| Responsive editor | Single-screen workspace on supported desktop and mobile viewport sizes |
| Offline-ready | Progressive Web App designed to work offline after initial caching |

## How it works

1. **Upload** a photo or artwork.
2. **Crop** the area you want to recreate.
3. **Customize** the grid size, color palette, and dithering.
4. **Preview** the finished mosaic in tile or stud mode.
5. **Export** your design and parts list, then build it brick by brick.

## Designed for real builds

| Mosaic size | Round plates required |
| --- | ---: |
| 10 × 10 | 100 |
| 32 × 32 | 1,024 |
| 48 × 48 | 2,304 |

The palette is based on cataloged opaque colors for BrickLink part **4073** (Plate, Round 1 × 1). Catalog inclusion does not guarantee current seller stock or availability in the quantities needed.

Export your mosaic as a PNG, a text parts list, a BrickLink-compatible XML inventory, or a printable PDF. Consistent color numbers across the PDF quadrants make it easier to follow the instructions.

## Technology

- **Vanilla JavaScript** with ES modules
- **HTML5 Canvas** for image processing and rendering
- **HTML and CSS** for the responsive interface
- **OKLab and linear-light sRGB** for color processing
- **Service Worker and Web App Manifest** for offline-ready PWA functionality
- **Cloudflare Pages** for static hosting

The editor processes images locally in the browser. There is no application backend or database required for mosaic generation.

## Project status

**Version 0.4.0** includes stabilization, mosaic-quality improvements, export enhancements, and production-readiness work. The release passed 55 automated regression tests in development; hosted offline behavior and live BrickLink imports still require verification.

This GitHub repository is a **project showcase**. The application source code is not included.

## Disclaimer

mosaik is an independent project and is not affiliated with, sponsored by, or endorsed by the LEGO Group or BrickLink. LEGO® is a trademark of the LEGO Group.

---

<div align="center">

**Make it brick by brick.**

[Try mosaik](https://mosaik-6m2.pages.dev/)

</div>
