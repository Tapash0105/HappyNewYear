(() => {
  "use strict";

  const heartsLayer = document.getElementById("hearts");
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");
  const printButton = document.getElementById("printButton");
  const fireworkButton = document.getElementById("fireworkButton");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Edit wish.json to change the greeting. Defaults keep the page working offline too.
  const defaultWish = {
    intro: "A little wish from the heart of your Ram Ji",
    message: "May this new year bring you closer to your dreams, fill your days with happiness, your heart with peace, and your life with good health, success and countless beautiful moments. Keep that killer smile always on ur face my Devi☺️",
    closing: "Here's to new beginnings, bigger dreams and a brighter tomorrow!",
    signature: "With warm wishes & good vibes"
  };

  fetch("./wish.json")
    .then(response => {
      if (!response.ok) throw new Error("Could not load wish.json");
      return response.json();
    })
    .then(applyWish)
    .catch(() => applyWish(defaultWish));

  function applyWish(wish) {
    document.getElementById("intro").textContent = wish.intro || defaultWish.intro;
    document.getElementById("message").textContent = wish.message || defaultWish.message;
    document.getElementById("closing").textContent = wish.closing || defaultWish.closing;
    document.getElementById("signature").textContent = wish.signature || defaultWish.signature;
  }

  function makeHearts() {
    if (reducedMotion) return;
    const symbols = ["♥", "♡", "❤"];
    const colors = ["#ff0000","#e60026","#dc143c","#b30000","#ff1744","#ff4d6d","#ff6b81","#f6b9ca"];
    for (let i = 0; i < 26; i++) {
      const heart = document.createElement("span");
      heart.className = "heart";
      heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.setProperty("--heart-color", colors[Math.floor(Math.random() * colors.length)]);
      heart.style.setProperty("--heart-size", `${10 + Math.random() * 17}px`);
      heart.style.setProperty("--fall-duration", `${8 + Math.random() * 9}s`);
      heart.style.setProperty("--fall-delay", `${-Math.random() * 16}s`);
      heart.style.setProperty("--sway", `${-55 + Math.random() * 110}px`);
      heartsLayer.appendChild(heart);
    }
  }

  let width = 0, height = 0, rockets = [], particles = [], animationId = null;
  const palette = ["#ffe7a3", "#ff9c85", "#ffd0dc", "#fff4d6", "#b9e4dc", "#f8c66d"];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launchRocket(x = Math.random() * width, targetY = height * (.12 + Math.random() * .32)) {
    rockets.push({
      x, y: height + 10, targetY,
      vx: (Math.random() - .5) * 1.2,
      vy: -(5 + Math.random() * 2.5),
      color: palette[Math.floor(Math.random() * palette.length)]
    });
  }

  function explode(x, y, color) {
    const count = 48 + Math.floor(Math.random() * 35);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.2 + Math.random() * 4.2;
      particles.push({
        x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        life: 45 + Math.random() * 28, maxLife: 73,
        color: Math.random() > .25 ? color : palette[Math.floor(Math.random() * palette.length)],
        size: 1 + Math.random() * 2
      });
    }
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";

    rockets = rockets.filter(r => r.y > r.targetY);
    for (const r of rockets) {
      r.x += r.vx; r.y += r.vy; r.vy += .025;
      ctx.beginPath(); ctx.moveTo(r.x, r.y + 13); ctx.lineTo(r.x, r.y);
      ctx.strokeStyle = r.color; ctx.lineWidth = 2; ctx.stroke();
      if (r.y <= r.targetY) explode(r.x, r.y, r.color);
    }

    particles = particles.filter(p => p.life > 0);
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy; p.vy += .035; p.vx *= .988; p.life--;
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    animationId = requestAnimationFrame(frame);
  }

  function celebrate() {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => launchRocket(width * (.15 + Math.random() * .7), height * (.12 + Math.random() * .34)), i * 180);
    }
  }

  printButton.addEventListener("click", () => window.print());
  fireworkButton.addEventListener("click", celebrate);

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas, { passive: true });
  makeHearts();

  if (!reducedMotion) {
    frame();
    celebrate();
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") launchRocket();
    }, 1500);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden" && animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      } else if (document.visibilityState === "visible" && !animationId) {
        frame();
      }
    });
  } else {
    canvas.style.display = "none";
  }
})();
