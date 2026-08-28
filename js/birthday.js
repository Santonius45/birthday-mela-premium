// Birthday visual effects.
const BirthdayFX = (() => {
  const confetti = document.getElementById("confetti");

  function launchConfetti(count = 100) {
    confetti.innerHTML = "";
    const shapes = ["#ef5d91", "#ffd166", "#8c6cc9", "#7bdff2", "#b8f2e6"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("i");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.setProperty("--x", `${Math.random() * 280 - 140}px`);
      piece.style.animationDelay = `${Math.random() * .7}s`;
      piece.style.background = shapes[Math.floor(Math.random() * shapes.length)];
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      confetti.appendChild(piece);
    }
    setTimeout(() => { confetti.innerHTML = ""; }, 4000);
  }

  function createParticles() {
    const container = document.getElementById("particles");
    if (!container) return;

    container.innerHTML = "";
    // Soft snowfall across the entire website.
    for (let i = 0; i < 55; i++) {
      const p = document.createElement("i");
      const size = 2 + Math.random() * 5;
      p.style.left = `${Math.random() * 100}%`;
      p.style.setProperty("--snow-size", `${size}px`);
      p.style.setProperty("--snow-duration", `${7 + Math.random() * 9}s`);
      p.style.setProperty("--snow-drift", `${Math.random() * 90 - 45}px`);
      p.style.setProperty("--snow-opacity", `${0.35 + Math.random() * 0.55}`);
      p.style.animationDelay = `${-Math.random() * 15}s`;
      container.appendChild(p);
    }
  }

  function setupMemoryVideos() {
    const section = document.getElementById("memories");
    const videos = section?.querySelectorAll(".memory-video-player");
    if (!section || !videos?.length) return;

    const playVideos = () => {
      videos.forEach(video => {
        video.muted = true;
        video.play().catch(() => {
          // Autoplay can still be blocked by a browser/device policy.
        });
      });
    };

    const pauseVideos = () => {
      videos.forEach(video => video.pause());
    };

    // Start both videos together when Little Memories enters the viewport.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) playVideos();
        else pauseVideos();
      });
    }, { threshold: 0.18 });

    observer.observe(section);
  }

  return { launchConfetti, createParticles, setupMemoryVideos };
})();

BirthdayFX.createParticles();
