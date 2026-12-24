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
    expectedPhotoCount: 15,
    expectedVideoCount: 5,
    photos: ["1000294386", "1000294387", "1000294388", "1000294390", "1000294391", "1000294392", "1000294393", "1000294394", "1000294429", "1000294431", "1000294432", "1000294433", "1000294434", "1000294436", "1000294437"],
    videos: ["1000294385", "1000294389", "1000294428", "1000294430", "1000294435"]
  },

  appearance: {
    accentColor: "#ff8a24",
    cyanColor: "#22d3ee"
  }
};
