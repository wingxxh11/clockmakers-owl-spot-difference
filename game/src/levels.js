// levels.js — the campaign: three scenes, each a list of planted
// differences in panel coordinates (596x560). Painters read the
// same ids, so a difference can never drift from its hit circle.
// Difficulty rises by count and by how quietly each change hides.

export const PANEL_W = 596;
export const PANEL_H = 560;

export const LEVELS = [
  {
    id: "attic",
    title: "1 · The Clockmaker's Attic",
    host: "Professor Hoot watches every tick.",
    parSeconds: 150,
    hints: 3,
    differences: [
      { id: "clock", x: 470, y: 105, r: 48, label: "The clock tells another time" },
      { id: "bowtie", x: 298, y: 356, r: 32, label: "Professor Hoot's bow tie changed colour" },
      { id: "candle", x: 522, y: 258, r: 32, label: "A candle went out" },
      { id: "book", x: 88, y: 220, r: 36, label: "A green book is missing" },
      { id: "moon", x: 112, y: 108, r: 52, label: "The moon changed its phase" },
      { id: "gear", x: 178, y: 476, r: 38, label: "A gear lost a tooth" },
      { id: "plant", x: 162, y: 212, r: 36, label: "The plant grew a leaf" },
      { id: "rug", x: 298, y: 530, r: 46, label: "The rug stripe changed colour" },
      { id: "cat", x: 446, y: 172, r: 38, label: "The shelf cat wandered off" },
      { id: "portrait", x: 74, y: 366, r: 42, label: "The portrait gained a hat" },
      { id: "key", x: 410, y: 458, r: 32, label: "The brass key is gone" },
      { id: "jar", x: 552, y: 330, r: 32, label: "The jar of stars drained" },
    ],
  },
  {
    id: "harbor",
    title: "2 · Dawn at Gull Harbor",
    host: "Captain Miso the cat keeps the dock.",
    parSeconds: 170,
    hints: 3,
    differences: [
      { id: "stripe", x: 118, y: 250, r: 44, label: "The lighthouse stripe changed colour" },
      { id: "sail", x: 452, y: 300, r: 42, label: "The sail emblem changed" },
      { id: "gulls", x: 330, y: 96, r: 44, label: "A gull joined the flock" },
      { id: "buoy", x: 520, y: 442, r: 34, label: "The buoy changed colour" },
      { id: "flag", x: 452, y: 196, r: 32, label: "The mast flag changed colour" },
      { id: "window", x: 238, y: 330, r: 32, label: "A cottage window lit up" },
      { id: "rope", x: 392, y: 486, r: 36, label: "The rope coil vanished" },
      { id: "sign", x: 196, y: 452, r: 36, label: "The fish sign flipped" },
      { id: "cloud", x: 500, y: 84, r: 44, label: "A cloud grew a bump" },
      { id: "foam", x: 120, y: 462, r: 40, label: "The foam curl changed" },
      { id: "lantern", x: 118, y: 128, r: 36, label: "The lighthouse lamp went dark" },
      { id: "scarf", x: 298, y: 428, r: 34, label: "Captain Miso's scarf changed colour" },
    ],
  },
  {
    id: "garden",
    title: "3 · The Fox's Tea Garden",
    host: "Madame Renard pours for twelve guests.",
    parSeconds: 200,
    hints: 2,
    differences: [
      { id: "bunting", x: 298, y: 74, r: 46, label: "A bunting flag changed colour" },
      { id: "teapot", x: 238, y: 372, r: 36, label: "The teapot lost its spots" },
      { id: "cake", x: 362, y: 366, r: 36, label: "A cherry left the cake" },
      { id: "cup", x: 298, y: 404, r: 30, label: "A teacup changed colour" },
      { id: "birdhouse", x: 84, y: 196, r: 36, label: "The birdhouse door moved" },
      { id: "can", x: 500, y: 470, r: 36, label: "The watering can changed colour" },
      { id: "sunflower", x: 528, y: 250, r: 40, label: "A sunflower lost a petal ring" },
      { id: "butterfly", x: 150, y: 120, r: 34, label: "The butterfly changed colour" },
      { id: "foxbow", x: 298, y: 300, r: 32, label: "Madame Renard's bow changed colour" },
      { id: "mushroom", x: 96, y: 486, r: 34, label: "A mushroom spot vanished" },
      { id: "bee", x: 430, y: 140, r: 32, label: "The bee flew away" },
      { id: "napkin", x: 196, y: 408, r: 30, label: "A napkin folded itself away" },
      { id: "lantern2", x: 470, y: 330, r: 34, label: "The garden lantern lit up" },
      { id: "path", x: 298, y: 516, r: 42, label: "A stepping stone cracked" },
    ],
  },
];
