(() => {
  'use strict';

  /* =========================================================
     1. OPENING SCREEN & REPLAY
     ========================================================= */
  const openingScreen = document.getElementById('opening-screen');
  const openBtn = document.getElementById('open-surprise-btn');
  const replayBtn = document.getElementById('replay-opening-btn');

  function openSurprise() {
    openingScreen.classList.add('is-dismissed');
    document.body.classList.remove('locked');
    window.scrollTo({ top: 0, behavior: 'instant' });
    startMusicIfAllowed();
  }

  function replayOpening() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      openingScreen.classList.remove('is-dismissed');
      document.body.classList.add('locked');
    }, 350);
  }

  openBtn.addEventListener('click', openSurprise);
  replayBtn.addEventListener('click', replayOpening);

  /* =========================================================
     2. SCROLL REVEAL OBSERVER
     ========================================================= */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* =========================================================
     3. AMBIENT GOLDEN PARTICLES & FLOATING LILY PETALS
     ========================================================= */
  const ambientCanvas = document.getElementById('ambient-canvas');
  const aCtx = ambientCanvas.getContext('2d');
  const petalImg = new Image();
  petalImg.src = 'assets/lily-petal.png';

  let aWidth = 0;
  let aHeight = 0;
  let particles = [];
  let petals = [];

  function resizeAmbient() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    aWidth = window.innerWidth;
    aHeight = window.innerHeight;
    ambientCanvas.width = aWidth * dpr;
    ambientCanvas.height = aHeight * dpr;
    aCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initAmbient() {
    resizeAmbient();
    const isMobile = aWidth < 768;
    const dustCount = isMobile ? 26 : 46;
    const petalCount = isMobile ? 9 : 16;

    particles = Array.from({ length: dustCount }, () => ({
      x: Math.random() * aWidth,
      y: Math.random() * aHeight,
      r: 0.9 + Math.random() * 1.9,
      vy: -(0.18 + Math.random() * 0.38),
      vx: (Math.random() - 0.5) * 0.22,
      alpha: 0.25 + Math.random() * 0.55,
      twinkle: Math.random() * Math.PI * 2,
    }));

    petals = Array.from({ length: petalCount }, () => ({
      x: Math.random() * aWidth,
      y: Math.random() * aHeight,
      size: 20 + Math.random() * 20,
      vy: 0.38 + Math.random() * 0.55,
      swayAmp: 0.4 + Math.random() * 0.65,
      swayPhase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.012,
      alpha: 0.45 + Math.random() * 0.35,
    }));
  }

  function animateAmbient() {
    aCtx.clearRect(0, 0, aWidth, aHeight);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.twinkle += 0.025;
      if (p.y < -10) {
        p.y = aHeight + 10;
        p.x = Math.random() * aWidth;
      }
      const glowAlpha = p.alpha * (0.6 + 0.4 * Math.sin(p.twinkle));
      aCtx.beginPath();
      aCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      aCtx.fillStyle = `rgba(243, 224, 158, ${glowAlpha.toFixed(3)})`;
      aCtx.fill();
    }

    if (petalImg.complete && petalImg.naturalWidth > 0) {
      for (let i = 0; i < petals.length; i++) {
        const pt = petals[i];
        pt.swayPhase += 0.016;
        pt.x += Math.sin(pt.swayPhase) * pt.swayAmp;
        pt.y += pt.vy;
        pt.rot += pt.vRot;
        if (pt.y > aHeight + 40) {
          pt.y = -40;
          pt.x = Math.random() * aWidth;
        }
        aCtx.save();
        aCtx.globalAlpha = pt.alpha;
        aCtx.translate(pt.x, pt.y);
        aCtx.rotate(pt.rot);
        aCtx.drawImage(petalImg, -pt.size / 2, -pt.size / 2, pt.size, pt.size);
        aCtx.restore();
      }
    }

    requestAnimationFrame(animateAmbient);
  }

  window.addEventListener('resize', resizeAmbient);
  initAmbient();
  requestAnimationFrame(animateAmbient);

  /* =========================================================
     4. ORIGINAL PHOTO GALLERY LIGHTBOX
     ========================================================= */
  const photos = [
    {
      src: 'assets/photo-1.jpg',
      alt: 'Jannat in traditional attire surrounded by floral garlands',
      caption: '01 — Timeless Grace',
    },
    {
      src: 'assets/photo-2.jpg',
      alt: 'Jannat in black embroidered outfit reaching for birthday balloons',
      caption: '02 — Sixteen & Shining',
    },
    {
      src: 'assets/photo-3.jpg',
      alt: 'Jannat in a floral black and pink outfit among green garden leaves',
      caption: '03 — Garden Blush',
    },
    {
      src: 'assets/photo-4.jpg',
      alt: 'Jannat in an embroidered orange outfit on a flower-decorated stage',
      caption: '04 — Festive Glow',
    },
    {
      src: 'assets/photo-5.jpg',
      alt: 'Jannat in a plum outfit by the lake with colorful boats',
      caption: '05 — Lakeside Calm',
    },
    {
      src: 'assets/photo-6.jpg',
      alt: 'Jannat in a black embroidered outfit seated on a marble floor',
      caption: '06 — Midnight Embroidery',
    },
  ];

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let activePhotoIndex = 0;

  function showLightbox(index) {
    activePhotoIndex = (index + photos.length) % photos.length;
    const item = photos[activePhotoIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightbox.classList.remove('hidden');
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
  }

  document.querySelectorAll('.photo-card').forEach((card) => {
    const idx = Number(card.getAttribute('data-index')) || 0;
    card.querySelector('.photo-frame-btn').addEventListener('click', () => showLightbox(idx));
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => showLightbox(activePhotoIndex - 1));
  lightboxNext.addEventListener('click', () => showLightbox(activePhotoIndex + 1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightbox(activePhotoIndex - 1);
    if (e.key === 'ArrowRight') showLightbox(activePhotoIndex + 1);
  });

  /* =========================================================
     5. INTERACTIVE 3D BIRTHDAY CAKE (16 CANDLES)
     ========================================================= */
  const topCandlesEl = document.getElementById('candles-top');
  const bottomCandlesEl = document.getElementById('candles-bottom');
  const blowBtn = document.getElementById('blow-candles-btn');
  const relightBtn = document.getElementById('relight-candles-btn');
  const wishBanner = document.getElementById('wish-banner');
  const cakeStatusText = document.getElementById('cake-status-text');
  const cakeConfettiCanvas = document.getElementById('cake-confetti-canvas');
  const cCtx = cakeConfettiCanvas.getContext('2d');

  const candleNodes = [];
  let wishCelebrated = false;

  function createCandle(index) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'candle';
    btn.setAttribute('aria-label', `Candle ${index + 1} (lit)`);
    btn.innerHTML =
      '<span class="candle-wick"></span>' +
      '<span class="candle-flame"></span>' +
      '<span class="candle-smoke"></span>';
    btn.addEventListener('click', () => extinguishSingleCandle(btn, index));
    return btn;
  }

  for (let i = 0; i < 16; i++) {
    const candle = createCandle(i);
    candleNodes.push(candle);
    if (i < 8) {
      topCandlesEl.appendChild(candle);
    } else {
      bottomCandlesEl.appendChild(candle);
    }
  }

  function extinguishSingleCandle(candle, index) {
    if (candle.classList.contains('is-out')) return;
    candle.classList.add('is-out', 'just-blown');
    candle.setAttribute('aria-label', `Candle ${index + 1} (blown out)`);
    setTimeout(() => candle.classList.remove('just-blown'), 1300);
    checkAllCandlesOut();
  }

  function checkAllCandlesOut() {
    const remaining = candleNodes.filter((c) => !c.classList.contains('is-out')).length;
    if (remaining === 0 && !wishCelebrated) {
      wishCelebrated = true;
      cakeStatusText.textContent = 'All 16 candles are out—celebrate your Sweet Sixteen!';
      wishBanner.classList.remove('hidden');
      blowBtn.classList.add('hidden');
      relightBtn.classList.remove('hidden');
      triggerCakeConfetti();
      playCelebrationChime();
    } else if (remaining > 0) {
      cakeStatusText.textContent = `${remaining} of 16 candles still glowing...`;
    }
  }

  blowBtn.addEventListener('click', () => {
    candleNodes.forEach((candle, i) => {
      setTimeout(() => {
        extinguishSingleCandle(candle, i);
      }, i * 55);
    });
  });

  relightBtn.addEventListener('click', () => {
    wishCelebrated = false;
    candleNodes.forEach((candle, i) => {
      candle.classList.remove('is-out', 'just-blown');
      candle.setAttribute('aria-label', `Candle ${i + 1} (lit)`);
    });
    wishBanner.classList.add('hidden');
    relightBtn.classList.add('hidden');
    blowBtn.classList.remove('hidden');
    cakeStatusText.textContent =
      'Tap any candle—or blow them all out together—to unlock your birthday celebration.';
  });

  /* Cake Confetti Burst */
  let confettiPieces = [];
  let confettiRunning = false;

  function triggerCakeConfetti() {
    const rect = cakeConfettiCanvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cakeConfettiCanvas.width = rect.width * dpr;
    cakeConfettiCanvas.height = rect.height * dpr;
    cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = ['#f5e6b3', '#d4af37', '#ffffff', '#e5e7eb', '#b88b1e'];
    confettiPieces = Array.from({ length: 110 }, () => ({
      x: rect.width / 2 + (Math.random() - 0.5) * 120,
      y: rect.height * 0.48,
      vx: (Math.random() - 0.5) * 8,
      vy: -(4 + Math.random() * 7),
      w: 5 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 1,
    }));

    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(stepConfetti);
    }
  }

  function stepConfetti() {
    const w = cakeConfettiCanvas.parentElement.clientWidth;
    const h = cakeConfettiCanvas.parentElement.clientHeight;
    cCtx.clearRect(0, 0, w, h);

    let alive = 0;
    for (let i = 0; i < confettiPieces.length; i++) {
      const p = confettiPieces[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.vx *= 0.99;
      p.rot += p.vRot;
      if (p.y > h * 0.85) p.alpha -= 0.025;
      if (p.alpha <= 0) continue;
      alive++;
      cCtx.save();
      cCtx.globalAlpha = Math.max(0, p.alpha);
      cCtx.translate(p.x, p.y);
      cCtx.rotate(p.rot);
      cCtx.fillStyle = p.color;
      cCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cCtx.restore();
    }

    if (alive > 0) {
      requestAnimationFrame(stepConfetti);
    } else {
      confettiRunning = false;
      cCtx.clearRect(0, 0, w, h);
    }
  }

  /* =========================================================
     6. GOLDEN FIREWORKS CELEBRATION CANVAS
     ========================================================= */
  const fwCanvas = document.getElementById('fireworks-canvas');
  const fwCtx = fwCanvas.getContext('2d');
  const launchFwBtn = document.getElementById('launch-fireworks-btn');

  let fwWidth = 0;
  let fwHeight = 0;
  let rockets = [];
  let sparks = [];
  let fwVisible = false;
  let fwTimer = 0;

  function resizeFireworks() {
    const rect = fwCanvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fwWidth = rect.width;
    fwHeight = rect.height;
    fwCanvas.width = fwWidth * dpr;
    fwCanvas.height = fwHeight * dpr;
    fwCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launchRocket(targetX, targetY) {
    const startX = fwWidth * (0.2 + Math.random() * 0.6);
    const tx = targetX !== undefined ? targetX : fwWidth * (0.15 + Math.random() * 0.7);
    const ty = targetY !== undefined ? targetY : fwHeight * (0.18 + Math.random() * 0.36);
    rockets.push({
      x: startX,
      y: fwHeight,
      tx,
      ty,
      vx: (tx - startX) / 38,
      vy: (ty - fwHeight) / 38,
      life: 38,
    });
  }

  function explodeRocket(x, y) {
    const count = fwWidth < 768 ? 44 : 68;
    const colors = ['#f5e6b3', '#d4af37', '#ffffff', '#ffd97d', '#e5e7eb'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = 1.6 + Math.random() * 4.2;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.013 + Math.random() * 0.012,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 1.4 + Math.random() * 1.8,
      });
    }
  }

  function animateFireworks() {
    if (fwVisible) {
      fwCtx.fillStyle = 'rgba(3, 3, 5, 0.22)';
      fwCtx.fillRect(0, 0, fwWidth, fwHeight);

      fwTimer++;
      if (fwTimer % 52 === 0 && rockets.length < 5) {
        launchRocket();
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.life--;
        fwCtx.beginPath();
        fwCtx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        fwCtx.fillStyle = '#f5e6b3';
        fwCtx.fill();
        if (r.life <= 0) {
          explodeRocket(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.045;
        s.vx *= 0.985;
        s.alpha -= s.decay;
        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        fwCtx.beginPath();
        fwCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        fwCtx.fillStyle = s.color;
        fwCtx.globalAlpha = s.alpha;
        fwCtx.fill();
        fwCtx.globalAlpha = 1;
      }
    }
    requestAnimationFrame(animateFireworks);
  }

  resizeFireworks();
  window.addEventListener('resize', resizeFireworks);

  if ('IntersectionObserver' in window) {
    const fwObserver = new IntersectionObserver(
      (entries) => {
        fwVisible = entries[0].isIntersecting;
        if (fwVisible && rockets.length === 0) launchRocket();
      },
      { threshold: 0.1 }
    );
    fwObserver.observe(fwCanvas);
  } else {
    fwVisible = true;
  }

  fwCanvas.addEventListener('click', (e) => {
    const rect = fwCanvas.getBoundingClientRect();
    launchRocket(e.clientX - rect.left, e.clientY - rect.top);
  });

  launchFwBtn.addEventListener('click', () => {
    for (let i = 0; i < 4; i++) {
      setTimeout(() => launchRocket(), i * 160);
    }
  });

  requestAnimationFrame(animateFireworks);

  /* =========================================================
     7. BACKGROUND BIRTHDAY SONG & WEB AUDIO CHIMES
     ========================================================= */
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const musicToggleLabel = document.getElementById('music-toggle-label');
  const muteBtn = document.getElementById('mute-btn');
  const iconSoundOn = document.getElementById('icon-sound-on');
  const iconSoundOff = document.getElementById('icon-sound-off');

  let audioCtx = null;
  let masterGain = null;
  let isPlaying = false;
  let isMuted = false;
  // Background song (uploaded track), looped
  const bgMusic = new Audio('assets/birthday-song.mp3');
  bgMusic.loop = true;
  bgMusic.preload = 'auto';
  bgMusic.volume = 0.7;

  function ensureAudio() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return false;
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = isMuted ? 0 : 0.24;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return true;
  }

  function playMusicBoxNote(freq, dur) {
    if (!audioCtx || isMuted) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const harm = audioCtx.createOscillator();
    const env = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harm.type = 'triangle';
    harm.frequency.setValueAtTime(freq * 2, now);

    const harmGain = audioCtx.createGain();
    harmGain.gain.value = 0.14;

    env.gain.setValueAtTime(0.001, now);
    env.gain.exponentialRampToValueAtTime(0.45, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.45);

    osc.connect(env);
    harm.connect(harmGain);
    harmGain.connect(env);
    env.connect(masterGain);

    osc.start(now);
    harm.start(now);
    osc.stop(now + dur + 0.5);
    harm.stop(now + dur + 0.5);
  }

  function setPlayingUI(playing) {
    isPlaying = playing;
    musicToggleBtn.classList.toggle('is-playing', playing);
    musicToggleBtn.setAttribute('aria-pressed', String(playing));
    musicToggleLabel.textContent = playing ? 'Pause Music' : 'Play Music';
  }

  function startMusicIfAllowed() {
    if (isPlaying) return;
    ensureAudio(); // unlock chime sounds on this user gesture
    setPlayingUI(true);
    const attempt = bgMusic.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(() => setPlayingUI(false));
    }
  }

  function pauseMusic() {
    bgMusic.pause();
    setPlayingUI(false);
  }

  function playCelebrationChime() {
    if (isMuted || !ensureAudio()) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      setTimeout(() => playMusicBoxNote(freq, 0.7), idx * 110);
    });
  }

  musicToggleBtn.addEventListener('click', () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      startMusicIfAllowed();
    }
  });

  muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    muteBtn.setAttribute('aria-pressed', String(isMuted));
    iconSoundOn.classList.toggle('hidden', isMuted);
    iconSoundOff.classList.toggle('hidden', !isMuted);
    bgMusic.muted = isMuted;
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(isMuted ? 0 : 0.24, audioCtx.currentTime, 0.05);
    }
  });
})();
