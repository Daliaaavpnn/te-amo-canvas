(function () {
  const style = document.createElement("style");
  style.textContent = `
    .music-box {
      position: fixed;
      right: 14px;
      bottom: 14px;
      z-index: 3;
      width: 240px;
      height: 78px;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.25);
      background: rgba(0, 0, 0, 0.8);
    }

    .music-box iframe {
      width: 100%;
      height: 100%;
      border: 0;
    }
  `;
  document.head.appendChild(style);

  const musicBox = document.createElement("div");
  musicBox.className = "music-box";

  const iframe = document.createElement("iframe");
  iframe.src = "https://www.youtube.com/embed/rYwXfmgNSVI?si=YlmRE6DkkHZIkdYN";
  iframe.title = "¿Hasta Dónde Te Quiero? - La Rondalla De Saltillo";
  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
  iframe.allowFullscreen = true;

  musicBox.appendChild(iframe);
  document.body.appendChild(musicBox);
})();
