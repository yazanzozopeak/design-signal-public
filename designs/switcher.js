(() => {
  const EDITIONS = [
    { id: "01-monolith", num: "01", name: "Monolith" },
    { id: "02-meridian", num: "02", name: "Meridian" },
    { id: "03-kuro", num: "03", name: "Kuro" },
    { id: "04-phosphor", num: "04", name: "Phosphor" },
    { id: "05-atelier", num: "05", name: "Atelier" },
    { id: "06-kinetic", num: "06", name: "Kinetic" },
    { id: "07-solstice", num: "07", name: "Solstice" },
    { id: "08-bauhaus", num: "08", name: "Bauhaus 26" },
    { id: "09-botanica", num: "09", name: "Botanica" },
    { id: "10-nocturne", num: "10", name: "Nocturne" },
    { id: "11-vellum", num: "11", name: "Vellum" },
    { id: "12-nordic-ice", num: "12", name: "Fjord" },
    { id: "13-verdigris", num: "13", name: "Verdigris" },
    { id: "14-carbon-gt", num: "14", name: "Carbon GT" },
    { id: "15-kyoto-bamboo", num: "15", name: "Take" },
    { id: "16-cobalt-press", num: "16", name: "Cobalt Press" },
    { id: "17-alchemist", num: "17", name: "Alchemist" },
    { id: "18-terrazzo", num: "18", name: "Terrazzo" },
    { id: "19-monochrome-ink", num: "19", name: "Chrome 00" },
    { id: "20-sonar", num: "20", name: "Sonar" },
    { id: "21-papercut", num: "21", name: "Origami" },
    { id: "22-espresso", num: "22", name: "Roastery" },
    { id: "23-teletext", num: "23", name: "Teletext 84" },
    { id: "24-amber-vinyl", num: "24", name: "Groove 33" },
    { id: "25-blueprint", num: "25", name: "Cyanotype" },
    { id: "26-saffron", num: "26", name: "Saffron" },
    { id: "27-mercury", num: "27", name: "Mercury" },
    { id: "28-forest-cabin", num: "28", name: "Timber" },
    { id: "29-pendulum", num: "29", name: "Pendulum" },
    { id: "30-prism-paper", num: "30", name: "Spectrum" },
    { id: "31-brutalist-concrete", num: "31", name: "Beton" },
    { id: "32-cinnabar", num: "32", name: "Cinnabar" },
    { id: "33-typewriter", num: "33", name: "Folio 68" },
    { id: "34-aurora-borealis", num: "34", name: "Polar" },
    { id: "35-ceramic", num: "35", name: "Kiln" },
    { id: "36-flightdeck", num: "36", name: "Avionics" },
    { id: "37-marigold", num: "37", name: "Marigold" },
    { id: "38-basalt", num: "38", name: "Basalt" },
    { id: "39-archive-index", num: "39", name: "Index 99" },
    { id: "40-zenith", num: "40", name: "Zenith" },
    { id: "41-diwan", num: "41", name: "ديوان · Diwan" },
    { id: "42-qalam", num: "42", name: "قلم · Qalam" },
    { id: "43-qasr", num: "43", name: "قصر · Qasr" },
    { id: "44-shihab", num: "44", name: "شهاب · Shihab" },
    { id: "45-bahr", num: "45", name: "بحر · Bahr" },
    { id: "46-nakhil", num: "46", name: "نخيل · Nakhil" },
    { id: "47-mizan", num: "47", name: "ميزان · Mizan" },
    { id: "48-oud", num: "48", name: "عود · Oud" },
    { id: "49-madar", num: "49", name: "مدار · Madar" },
    { id: "50-fajr", num: "50", name: "فجر · Fajr" }
  ];

  const currentId = document.documentElement.dataset.edition || "";
  const idx = EDITIONS.findIndex((e) => e.id === currentId);
  if (idx === -1) return;

  const prev = EDITIONS[(idx - 1 + EDITIONS.length) % EDITIONS.length];
  const next = EDITIONS[(idx + 1) % EDITIONS.length];
  const curr = EDITIONS[idx];

  const style = document.createElement("style");
  style.textContent = `
    .sig-dock {
      position: fixed; bottom: 16px; left: 50%; transform: translateX(-50%);
      direction: ltr; z-index: 9999; display: flex; align-items: center; gap: 6px;
      padding: 6px 8px; border-radius: 999px;
      background: rgba(14, 14, 15, 0.88); color: #f3f1ed;
      border: 1px solid rgba(255, 255, 255, 0.14);
      backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px; letter-spacing: 0.04em;
      box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);
      max-width: calc(100vw - 24px);
    }
    .sig-dock a {
      color: #f3f1ed; text-decoration: none; padding: 5px 10px;
      border-radius: 999px; transition: background 0.2s, color 0.2s;
      white-space: nowrap; display: inline-flex; align-items: center; gap: 5px;
    }
    .sig-dock a:hover { background: rgba(255, 255, 255, 0.14); color: #ffffff; }
    .sig-dock .sig-sep { width: 1px; height: 14px; background: rgba(255, 255, 255, 0.16); }
    .sig-dock .sig-curr {
      padding: 5px 10px; color: rgba(243, 241, 237, 0.72);
      white-space: nowrap;
    }
    .sig-dock .sig-curr strong { color: #ffffff; font-weight: 600; }
    @media (max-width: 600px) {
      .sig-dock .sig-label { display: none; }
    }
  `;
  document.head.appendChild(style);

  const nav = document.createElement("aside");
  nav.className = "sig-dock";
  nav.setAttribute("aria-label", "Design collection switcher");
  nav.innerHTML = `
    <a href="../index.html" title="All 50 Designs Gallery">&#9638; <span class="sig-label">Gallery</span></a>
    <span class="sig-sep" aria-hidden="true"></span>
    <a href="../${prev.id}/index.html" title="Previous: ${prev.num} ${prev.name}">&larr; <span class="sig-label">${prev.num}</span></a>
    <span class="sig-curr"><strong>${curr.num}</strong> / 50 · ${curr.name}</span>
    <a href="../${next.id}/index.html" title="Next: ${next.num} ${next.name}"><span class="sig-label">${next.num}</span> &rarr;</a>
  `;
  document.body.appendChild(nav);
})();
