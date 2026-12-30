(function () {
  const style = document.createElement("style");
  style.textContent = `
    .music-controls {
      position: fixed;
      right: 14px;
      bottom: 14px;
      z-index: 3;
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .music-btn {
      background: rgba(0, 0, 0, 0.8);
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.35);
      border-radius: 999px;
      padding: 8px 14px;
      font-size: 13px;
      text-decoration: none;
      cursor: pointer;
    }
    .music-player {
      position: fixed;
      right: 14px;
      bottom: 62px;
      z-index: 3;
      width: 300px;
      height: 170px;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.3);
      background: #000;
      display: none;
    }
    .music-player.open {
      display: block;
    }
    .music-player iframe {
      width: 100%;
      height: 100%;
      border: 0;
    }
  `;
  document.head.appendChild(style);

  const player = document.createElement("div");
  player.className = "music-player";
  player.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/rYwXfmgNSVI?si=YlmRE6DkkHZIkdYN"
      title="¿Hasta Dónde Te Quiero? - La Rondalla De Saltillo"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
    ></iframe>
  `;

  const controls = document.createElement("div");
  controls.className = "music-controls";

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "music-btn";
  toggleBtn.textContent = "♪ Reproductor";
  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    player.classList.toggle("open");
  });

  const linkBtn = document.createElement("a");
  linkBtn.className = "music-btn";
  linkBtn.href = "https://youtu.be/rYwXfmgNSVI?si=YlmRE6DkkHZIkdYN";
  linkBtn.target = "_blank";
  linkBtn.rel = "noopener noreferrer";
  linkBtn.textContent = "Abrir en YouTube";
  linkBtn.addEventListener("click", (e) => e.stopPropagation());

  controls.appendChild(toggleBtn);
  controls.appendChild(linkBtn);
  document.body.appendChild(player);
  document.body.appendChild(controls);
})();
