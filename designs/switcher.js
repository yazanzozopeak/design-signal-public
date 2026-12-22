(() => {
  const EDITIONS = [
    { id: "01-monolith", num: "01", name: "Monolith", tag: "Brutalist Editorial" },
    { id: "02-meridian", num: "02", name: "Meridian", tag: "3D Cartography" },
    { id: "03-kuro", num: "03", name: "Kuro", tag: "Wabi-Sabi Ink" },
    { id: "04-phosphor", num: "04", name: "Phosphor", tag: "Oscilloscope Lab" },
    { id: "05-atelier", num: "05", name: "Atelier", tag: "Editorial Lookbook" },
    { id: "06-kinetic", num: "06", name: "Kinetic", tag: "3D Fluid Metal" },
    { id: "07-solstice", num: "07", name: "Solstice", tag: "Solar Terracotta" },
    { id: "08-bauhaus", num: "08", name: "Bauhaus 26", tag: "Constructivist" },
    { id: "09-botanica", num: "09", name: "Botanica", tag: "Field Journal" },
    { id: "10-nocturne", num: "10", name: "Nocturne", tag: "35mm Cinema" }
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
      z-index: 9999; display: flex; align-items: center; gap: 6px;
      padding: 6px 8px; border-radius: 999px;
      background: rgba(14, 14, 15, 0.86); color: #f3f1ed;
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
    <a href="../index.html" title="All 10 Designs Gallery">&#9638; <span class="sig-label">Gallery</span></a>
    <span class="sig-sep" aria-hidden="true"></span>
    <a href="../${prev.id}/index.html" title="Previous: ${prev.num} ${prev.name}">&larr; <span class="sig-label">${prev.num}</span></a>
    <span class="sig-curr"><strong>${curr.num}</strong> / 10 · ${curr.name}</span>
    <a href="../${next.id}/index.html" title="Next: ${next.num} ${next.name}"><span class="sig-label">${next.num}</span> &rarr;</a>
  `;
  document.body.appendChild(nav);
})();
