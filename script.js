(function () {
  "use strict";

  const video = document.getElementById("wildlife-video");
  const toggleBtn = document.getElementById("toggle-btn");
  const btnIcon = toggleBtn.querySelector(".btn-icon");
  const btnLabel = toggleBtn.querySelector(".btn-label");

  const liveRegion = document.createElement("div");
  liveRegion.setAttribute("aria-live", "polite");
  liveRegion.setAttribute("aria-atomic", "true");
  liveRegion.classList.add("sr-only");
  document.body.appendChild(liveRegion);

  const srStyle = document.createElement("style");
  srStyle.textContent = `
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0,0,0,0);
      white-space: nowrap;
      border: 0;
    }
  `;
  document.head.appendChild(srStyle);

  function updateButton(isPlaying) {
    if (isPlaying) {
      btnIcon.textContent = "⏸";
      btnLabel.textContent = "Hide Video";
      toggleBtn.setAttribute("aria-pressed", "true");
    } else {
      btnIcon.textContent = "▶";
      btnLabel.textContent = "Play Video";
      toggleBtn.setAttribute("aria-pressed", "false");
    }
  }

  function playAndShow() {
    video.hidden = false;
    video.play().catch(function (err) {
      console.warn("Playback failed:", err);
    });
    updateButton(true);
    liveRegion.textContent = "Video is now playing.";
  }

  function pauseAndHide() {
    video.pause();
    video.hidden = true;
    updateButton(false);
    liveRegion.textContent = "Video is hidden.";
  }

  toggleBtn.addEventListener("click", function () {
    if (video.hidden || video.paused) {
      playAndShow();
    } else {
      pauseAndHide();
    }
  });

  video.addEventListener("ended", function () {
    updateButton(false);
    liveRegion.textContent = "Video has ended.";
  });

  video.addEventListener("pause", function () {
    btnIcon.textContent = "▶";
    btnLabel.textContent = "Play Video";
    toggleBtn.setAttribute("aria-pressed", "false");
  });

  video.addEventListener("play", function () {
    updateButton(true);
  });

  updateButton(false);

})();