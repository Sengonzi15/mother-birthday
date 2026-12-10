document.addEventListener("DOMContentLoaded", () => {
  const welcomeOverlay = document.getElementById("welcome-overlay");
  const openTributeBtn = document.getElementById("open-tribute-btn");
  const mainContent = document.getElementById("main-content");

  // Single Unified Audio Engine & Controls
  const bgMusic = document.getElementById("bg-music");
  const musicToggleBtn = document.getElementById("music-toggle-btn");
  const nextTrackBtn = document.getElementById("next-track-btn");
  const nowPlayingLabel = document.getElementById("now-playing-label");

  // Interactive Elements
  const silentVideos = document.querySelectorAll(".silent-tribute-video");
  const showerPetalsBtn = document.getElementById("shower-petals-btn");
  const candleTrigger = document.getElementById("candle-trigger");
  const flame = document.getElementById("flame");
  const cakeStatusText = document.getElementById("cake-status-text");

  // 3-Song Root Playlist
  const playlist = [
    { title: "Queen of December", src: "./Queen_of_December.mp3" },
    { title: "Queen of the Tenth", src: "./Queen_of_the_Tenth.mp3" },
    { title: "Wooden Kitchen Floor", src: "./Wooden_Kitchen_Floor.mp3" }
  ];

  let currentTrackIndex = 0;
  let isPlaying = false;

  // ==========================================
  // 1. 3-SONG SEAMLESS PLAYLIST ENGINE
  // ==========================================
  function loadAndPlayTrack(index) {
    if (!bgMusic) return;
    currentTrackIndex = (index + playlist.length) % playlist.length;
    const track = playlist[currentTrackIndex];

    bgMusic.src = track.src;
    bgMusic.volume = 1.0;
    if (nowPlayingLabel) {
      nowPlayingLabel.textContent = track.title;
    }

    bgMusic
      .play()
      .then(() => {
        isPlaying = true;
        if (musicToggleBtn) musicToggleBtn.textContent = "⏸️";
      })
      .catch((err) => {
        console.log("Audio playback awaiting interaction:", err);
      });
  }

  if (bgMusic) {
    bgMusic.addEventListener("ended", () => {
      loadAndPlayTrack(currentTrackIndex + 1);
    });
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener("click", () => {
      if (!bgMusic) return;
      if (isPlaying) {
        bgMusic.pause();
        musicToggleBtn.textContent = "▶️";
        isPlaying = false;
      } else {
        bgMusic
          .play()
          .then(() => {
            musicToggleBtn.textContent = "⏸️";
            isPlaying = true;
          })
          .catch((err) => console.log("Resume error:", err));
      }
    });
  }

  if (nextTrackBtn) {
    nextTrackBtn.addEventListener("click", () => {
      loadAndPlayTrack(currentTrackIndex + 1);
    });
  }

  // ==========================================
  // 2. WELCOME INVITATION GATEWAY
  // ==========================================
  if (openTributeBtn) {
    openTributeBtn.addEventListener("click", () => {
      loadAndPlayTrack(0);
      launchConfetti(280);

      if (welcomeOverlay) welcomeOverlay.classList.add("hidden");
      if (mainContent) mainContent.classList.remove("content-hidden");

      startSparkles();
      initScrollReveal();
    });
  }

  // ==========================================
  // 3. MUTED VIDEOS & COVER POSTER AUTO-RESET
  // ==========================================
  silentVideos.forEach((video) => {
    video.muted = true;
    video.volume = 0;

    // Enforce muted state even if user unmutes via native controls
    video.addEventListener("volumechange", () => {
      if (!video.muted || video.volume > 0) {
        video.muted = true;
        video.volume = 0;
      }
    });

    // Reset back to cover poster image when finished
    video.addEventListener("ended", () => {
      video.load();
    });
  });

  // ==========================================
  // 4. CONTINUOUS SMOOTH SCROLL REVEAL
  // ==========================================
  function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          } else {
            entry.target.classList.remove("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  // ==========================================
  // 5. INTERACTIVE CAKE, CANDLE & CONFETTI BUTTON
  // ==========================================
  if (candleTrigger) {
    candleTrigger.addEventListener("click", () => {
      if (flame && !flame.classList.contains("out")) {
        flame.classList.add("out");
        if (cakeStatusText) {
          cakeStatusText.textContent =
            "Wish Granted! May God bless you with endless health and joy, Mummy! 🎉❤️";
        }
        launchConfetti(300);
      } else if (flame) {
        // Allow relighting if tapped again
        flame.classList.remove("out");
        if (cakeStatusText) {
          cakeStatusText.textContent =
            "Candle relit! Tap the flame anytime to make another wish ✨";
        }
      }
    });
  }

  if (showerPetalsBtn) {
    showerPetalsBtn.addEventListener("click", () => {
      launchConfetti(240);
    });
  }

  // ==========================================
  // 6. COUNTDOWN TO DECEMBER 10, 2027
  // ==========================================
  const targetBirthday = new Date("December 10, 2027 00:00:00").getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetBirthday - now;

    const dElem = document.getElementById("days");
    const hElem = document.getElementById("hours");
    const mElem = document.getElementById("minutes");
    const sElem = document.getElementById("seconds");

    if (diff > 0) {
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      if (dElem) dElem.textContent = d < 10 ? "0" + d : String(d);
      if (hElem) hElem.textContent = h < 10 ? "0" + h : String(h);
      if (mElem) mElem.textContent = m < 10 ? "0" + m : String(m);
      if (sElem) sElem.textContent = s < 10 ? "0" + s : String(s);
    }
  }

  setInterval(updateCountdown, 1000);
  updateCountdown();

  // ==========================================
  // 7. LIGHT PINK, SKY BLUE & GOLD CONFETTI ENGINE
  // ==========================================
  const confettiCanvas = document.getElementById("confetti-canvas");
  const ctx = confettiCanvas ? confettiCanvas.getContext("2d") : null;
  let particles = [];
  let confettiAnimating = false;

  function resizeConfettiCanvas() {
    if (!confettiCanvas) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  window.addEventListener("resize", resizeConfettiCanvas);
  resizeConfettiCanvas();

  function launchConfetti(count = 240) {
    if (!confettiCanvas || !ctx) return;

    const palette = [
      "#ec4899", // Rose Pink
      "#f9a8d4", // Soft Blush Pink
      "#38bdf8", // Sky Blue
      "#bae6fd", // Light Ice Blue
      "#facc15", // Warm Gold
      "#ffffff"  // Pure White
    ];

    for (let i = 0; i < count; i++) {
      particles.push({
        x: confettiCanvas.width / 2 + (Math.random() - 0.5) * 260,
        y: confettiCanvas.height * 0.35,
        vx: (Math.random() - 0.5) * 18,
        vy: (Math.random() - 0.5) * 18 - 5,
        width: Math.random() * 10 + 5,
        height: Math.random() * 6 + 4,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * 360,
        rSpeed: (Math.random() - 0.5) * 12
      });
    }

    if (!confettiAnimating) {
      confettiAnimating = true;
      animateConfetti();
    }
  }

  function animateConfetti() {
    if (!ctx || !confettiCanvas) return;
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22; // Gravity
      p.vx *= 0.99; // Gentle air drag
      p.rotation += p.rSpeed;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
      ctx.restore();

      if (p.y > confettiCanvas.height + 20) {
        particles.splice(i, 1);
      }
    }

    if (particles.length > 0) {
      requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimating = false;
    }
  }

  // ==========================================
  // 8. SUBTLE AMBIENT PASTEL SPARKLES
  // ==========================================
  function startSparkles() {
    const canvas = document.getElementById("sparkle-canvas");
    if (!canvas) return;
    const sCtx = canvas.getContext("2d");

    function resizeSparkleCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeSparkleCanvas);
    resizeSparkleCanvas();

    const sparkleColors = [
      "236, 72, 153", // Soft Pink
      "56, 189, 248", // Sky Blue
      "245, 158, 11"  // Warm Gold
    ];

    const sparkles = Array.from({ length: 42 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2.5 + 1.2,
      alpha: Math.random(),
      speed: Math.random() * 0.015 + 0.005,
      rgb: sparkleColors[Math.floor(Math.random() * sparkleColors.length)]
    }));

    function drawSparkles() {
      sCtx.clearRect(0, 0, canvas.width, canvas.height);
      sparkles.forEach((s) => {
        s.alpha += s.speed;
        if (s.alpha > 0.85 || s.alpha < 0.05) s.speed = -s.speed;

        sCtx.beginPath();
        sCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        sCtx.fillStyle = `rgba(${s.rgb}, ${Math.max(0, Math.min(0.85, s.alpha))})`;
        sCtx.fill();
      });
      requestAnimationFrame(drawSparkles);
    }

    drawSparkles();
  }
});