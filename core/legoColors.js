/**
 * LEGO / BrickLink stud color palette (RGB)
 * Covers solid, transparent, pearl, chrome, metallic, and glow colors.
 *
 * Format:
 * { id, name, r, g, b }
 */

export const LEGO_COLORS = [

  /* =========================
     NEUTRALS
     ========================= */

  { id: 1,   name: "White", r: 242, g: 243, b: 242 },
  { id: 11,  name: "Black", r: 27,  g: 42,  b: 52  },

  { id: 141, name: "Light Gray", r: 163, g: 162, b: 164 },
  { id: 140, name: "Dark Gray",  r: 99,  g: 95,  b: 98  },

  { id: 208, name: "Light Stone Gray", r: 229, g: 228, b: 223 },
  { id: 199, name: "Dark Stone Gray",  r: 99,  g: 95,  b: 98  },

  /* =========================
     PRIMARY COLORS
     ========================= */

  { id: 5,   name: "Red",        r: 196, g: 40,  b: 27  },
  { id: 124, name: "Bright Red", r: 180, g: 0,   b: 0   },
  { id: 154, name: "Dark Red",   r: 123, g: 0,   b: 27  },

  { id: 24,  name: "Yellow", r: 245, g: 205, b: 47  },
  { id: 119, name: "Light Yellow", r: 255, g: 236, b: 108 },

  { id: 7,   name: "Blue", r: 13, g: 105, b: 171 },
  { id: 23,  name: "Dark Blue", r: 0,  g: 32,  b: 96  },
  { id: 194, name: "Medium Blue", r: 94, g: 116, b: 140 },

  /* =========================
     GREENS
     ========================= */

  { id: 28,  name: "Dark Green",   r: 0,   g: 69,  b: 26  },
  { id: 37,  name: "Bright Green", r: 75,  g: 151, b: 74  },
  { id: 120, name: "Light Green",  r: 193, g: 202, b: 153 },
  { id: 151, name: "Sand Green",   r: 120, g: 144, b: 129 },

  /* =========================
     ORANGES / BROWNS / TANS
     ========================= */

  { id: 38,  name: "Dark Orange", r: 160, g: 95,  b: 52  },
  { id: 88,  name: "Reddish Brown", r: 105, g: 64,  b: 39  },
  { id: 8,   name: "Brown", r: 83, g: 33, b: 21 },

  { id: 2,   name: "Tan", r: 215, g: 197, b: 153 },
  { id: 69,  name: "Dark Tan", r: 144, g: 116, b: 80 },

  /* =========================
     BLUES (EXTENDED)
     ========================= */

  { id: 191, name: "Bright Light Blue", r: 159, g: 195, b: 233 },
  { id: 192, name: "Light Blue",        r: 180, g: 210, b: 228 },
  { id: 153, name: "Sand Blue",         r: 96,  g: 116, b: 140 },

  /* =========================
     PURPLES / PINKS
     ========================= */

  { id: 154, name: "Dark Purple", r: 95, g: 38, b: 131 },
  { id: 71,  name: "Magenta",     r: 181, g: 41, b: 82  },
  { id: 47,  name: "Dark Pink",   r: 200, g: 112, b: 128 },

  /* =========================
     TRANSPARENT (STUDS EXIST)
     ========================= */

  { id: 36,  name: "Trans-Green", r: 0,   g: 143, b: 54  },
  { id: 39,  name: "Trans-Dark Blue", r: 0, g: 61, b: 165 },
  { id: 40,  name: "Trans-Light Blue", r: 173, g: 216, b: 230 },
  { id: 41,  name: "Trans-Clear", r: 255, g: 255, b: 255 },
  { id: 42,  name: "Trans-Red", r: 196, g: 40, b: 27 },
  { id: 44,  name: "Trans-Yellow", r: 245, g: 205, b: 47 },

  /* =========================
     METALLIC / PEARL / CHROME
     ========================= */

  { id: 115, name: "Pearl Gold", r: 231, g: 149, b: 0   },
  { id: 77,  name: "Pearl Dark Gray", r: 102, g: 102, b: 96  },
  { id: 95,  name: "Flat Silver", r: 137, g: 135, b: 136 },

  /* =========================
     GLOW
     ========================= */

  { id: 294, name: "Glow In Dark White", r: 224, g: 255, b: 196 }
];

/* =========================
   PHOTO-SAFE LEGO PALETTE
   (for image quantization)
   ========================= */

export const LEGO_PHOTO_COLORS = LEGO_COLORS.filter(c => {
  // remove special finishes
  if (/Trans|Pearl|Chrome|Metallic|Glow/i.test(c.name)) return false;

  // remove near-duplicate stone grays
  if (c.name === "Dark Stone Gray") return false;

  return true;
});