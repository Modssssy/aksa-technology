/**
 * AKSA site rendering. Most users should edit ONLY site-config.js.
 * Safely updates visible text using textContent (never injects user HTML).
 */
(function () {
  "use strict";
  const config = window.AKSA_SITE;
  if (!config) return;
  const first = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const write = (selector, value) => {
    const element = first(selector);
    if (element && value !== undefined && value !== null) element.textContent = String(value);
  };
  const number = value => Number.isFinite(Number(value)) ? Number(value) : 0;
  const travel = item => [item.x, item.y, item.z].map(number).join(" × ");

  // Company identity, hero and key capacity indicators.
  document.title = config.companyName + " | Precision Engineering";
  write(".hero-copy > .eyebrow", config.hero.eyebrow);
  const title = first(".hero-copy h1");
  if (title) {
    title.textContent = config.hero.titleBefore + " ";
    const highlight = document.createElement("span");
    highlight.textContent = config.hero.titleHighlight;
    title.append(highlight);
  }
  write(".hero-copy > p:not(.hero-disclaimer)", config.hero.description);
  write(".hero-facts > div:nth-child(1) strong", config.maxComponentLengthMetres + " m");
  write(".hero-facts > div:nth-child(2) strong", config.loadHandlingTonnes + " t");
  write(".hero-facts > div:nth-child(3) strong", config.machineTravels.length);
  write(".spec-highlight > div:nth-child(1) strong", "UP TO " + config.maxComponentLengthMetres + " METRES");
  write(".spec-highlight > div:nth-child(2) strong", config.loadHandlingTonnes + " TONNES");
  write(".spec-highlight > div:nth-child(3) strong", config.angularHeadAvailable ? "ANGULAR HEAD" : "ANGULAR HEAD: ASK");
  write(".spec-highlight > div:nth-child(4) strong", config.qcReportsAvailable ? "QC REPORTS" : "QC: ASK");
  write(".longform-visual text[fill='#ffb876']", "UP TO " + config.maxComponentLengthMetres + " METRES");

  const machines = all(".machine-spec-card");
  config.machineTravels.forEach((item, i) => {
    const card = machines[i];
    if (!card) return;
    const value = travel(item);
    const heading = card.querySelector(".spec-info h3");
    if (heading) heading.textContent = value;
    const diagram = card.querySelector(".blueprint svg");
    if (diagram) {
      diagram.setAttribute("aria-label", "Illustrative machine travel for " + value + " millimetres");
      const label = Array.from(diagram.querySelectorAll("text")).find(node => /mm/.test(node.textContent));
      if (label) label.textContent = value + " mm";
    }
  });
  const tableRows = all(".capacity-table tbody tr");
  config.machineTravels.forEach((item, i) => {
    if (!tableRows[i]) return;
    const columns = tableRows[i].querySelectorAll("td");
    if (columns.length >= 5) {
      columns[1].textContent = number(item.x) + " mm";
      columns[2].textContent = number(item.y) + " mm";
      columns[3].textContent = number(item.z) + " mm";
      columns[4].textContent = String(item.application || "Confirm your job requirements");
    }
  });
  write(".hero-mini-technical strong", config.machineTravels.length
    ? travel(config.machineTravels[config.machineTravels.length - 1]) + " mm" : "Confirm travel");

  // Brand labels are plain text, not unverified manufacturer certifications.
  const brands = first(".brand-logos");
  if (brands && Array.isArray(config.machineBrands)) {
    brands.replaceChildren(...config.machineBrands.map(name => {
      const element = document.createElement("span");
      element.textContent = String(name);
      return element;
    }));
  }
  write("#atc .section-heading h2", config.atc.toolsPerMachine + "-Tool ATC Across " + config.atc.equippedMachines + " Machines.");
  write(".atc-numbers > div:first-child strong", config.atc.toolsPerMachine);
  write(".atc-numbers > div:nth-child(2) strong", String(config.atc.equippedMachines).padStart(2, "0"));

  if (config.appearance) {
    if (/^#[0-9a-f]{6}$/i.test(config.appearance.accentColor || "")) {
      document.documentElement.style.setProperty("--accent", config.appearance.accentColor);
    }
    if (/^#[0-9a-f]{6}$/i.test(config.appearance.cyanColor || "")) {
      document.documentElement.style.setProperty("--cyan", config.appearance.cyanColor);
    }
  }
  // Gallery is controlled by its own data-driven file. Do not display
  // expected media as actually uploaded until real files load successfully.
  const gallery = config.gallery || {};
  write(".real-gallery-teaser .section-heading p",
    "Browse real machine setups, machining, components and QC images in our media gallery. " +
    "Photos and videos become available after their files are published.");
  write("#real-gallery .real-gallery-index", "01 / Machines & Setups");
})();
