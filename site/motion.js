// An illustrative paired-dot stimulus, after Ghimire et al. (2025).
// Both members of a pair move rightward, crossing at +/-45 degrees.
// Their maximum separation sets the path length and thus their lifetime.
(() => {
  const dialog = document.getElementById("demo");
  const canvas = dialog.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx || !dialog.showModal) return;

  const slider = document.getElementById("separation");
  const play = document.getElementById("play");
  const radius = 132;
  const pairs = Array.from({length: 90}, () => ({}));
  let frame, lastTime;
  let running = false;
  let distance;

  function place(pair, randomPhase) {
    const angle = Math.random() * Math.PI * 2;
    const r = (radius - distance / Math.SQRT2) * Math.sqrt(Math.random());
    pair.x = r * Math.cos(angle);
    pair.y = r * Math.sin(angle);
    pair.progress = randomPhase ? Math.random() : 0;
  }

  function draw(seconds) {
    ctx.setTransform(2, 0, 0, 2, canvas.width / 2, canvas.height / 2);
    ctx.fillStyle = "#10141c";
    ctx.fillRect(-240, -150, 480, 300);
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    for (const pair of pairs) {
      pair.progress += seconds * 158 / distance;
      if (pair.progress >= 1) place(pair, false);
      const d = (pair.progress - 0.5) * distance;
      for (const sign of [-1, 1]) {
        const x = pair.x + d;
        const y = pair.y + sign * d;
        ctx.moveTo(x + 1.6, y);
        ctx.arc(x, y, 1.6, 0, Math.PI * 2);
      }
    }
    ctx.fill();
  }

  function reset() {
    distance = 7 + Number(slider.value) * 4;
    pairs.forEach(pair => place(pair, true));
    draw(0);
  }

  function animate(time) {
    draw(Math.min(0.04, (time - lastTime) / 1000));
    lastTime = time;
    frame = requestAnimationFrame(animate);
  }

  function setPlaying(active) {
    cancelAnimationFrame(frame);
    running = active;
    play.textContent = active ? "Pause" : "Play";
    if (active) {
      lastTime = performance.now();
      frame = requestAnimationFrame(animate);
    }
  }

  play.addEventListener("click", () => setPlaying(!running));
  slider.addEventListener("input", reset);
  dialog.addEventListener("close", () => setPlaying(false));
  dialog.addEventListener("click", event => {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  document.querySelectorAll("[data-demo]").forEach(trigger => {
    trigger.hidden = false;
    trigger.setAttribute("aria-haspopup", "dialog");
    if (trigger.tagName === "A") {
      trigger.setAttribute("aria-label", "Open the paired-dot motion demo");
      trigger.title = "Try the motion demo";
    }
    trigger.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      reset();
      dialog.showModal();
      setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    });
  });
})();
