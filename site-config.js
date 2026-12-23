/**
 * AKSA TECHNOLOGY — EASY EDIT FILE
 *
 * Edit the values here in GitHub → site-config.js → pencil icon → Commit.
 * No programming knowledge needed. Keep quotes and commas.
 * Changes update text on the homepage and photo gallery automatically.
 *
 * DON'T put private information, email API keys or passwords here.
 * Email delivery is configured privately in Vercel.
 */
window.AKSA_SITE = {
  companyName: "AKSA Technology",
  tagline: "Precision CNC Milling & Heavy Machining",
  hero: {
    eyebrow: "AKSA Technology • CNC Machining Solutions",
    titleBefore: "From Small Parts to",
    titleHighlight: "6-Metre Jobs.",
    description: "Precision CNC milling, complex industrial machining and large-component projects. Explore our machine travels, 10-tonne load-handling capability, angular head machining and QC reporting."
  },

  // These are MACHINING CAPABILITIES, not necessarily axis travel.
  maxComponentLengthMetres: 6,
  loadHandlingTonnes: 10,
  angularHeadAvailable: true,
  qcReportsAvailable: true,

  // Machine travel configurations: X, Y and Z in millimetres.
  // Do not assign a machine brand to a travel size without confirming it.
  machineTravels: [
    { x: 800,  y: 500,  z: 500,  application: "Smaller precision components" },
    { x: 850,  y: 500,  z: 500,  application: "Small part machining" },
    { x: 2500, y: 1800, z: 750,  application: "Large industrial work" },
    { x: 4000, y: 2000, z: 1000, application: "Heavy component machining" }
  ],

  // These are machine brands present at AKSA, not models per configuration.
  machineBrands: ["COSMOS", "STM", "GLOBAL", "AWEA"],

  // 24 tool positions on EACH of 3 machines (not 24 machines).
  atc: { toolsPerMachine: 24, equippedMachines: 3 },

  gallery: {
    expectedPhotoCount: 84,
    expectedVideoCount: 10,
    // Images and videos are published from the GitHub incoming/ upload workflow.
    // Do not edit the media URL pattern unless changing the uploader too.
    photoStartId: 3297,
    photoEndId: 3380,
    videoStartId: 5015,
    videoEndId: 5024
  },

  appearance: {
    accentColor: "#ff8a24",
    cyanColor: "#22d3ee"
  }
};
