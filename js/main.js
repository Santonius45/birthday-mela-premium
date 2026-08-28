const App = (() => {
  const music = document.getElementById("birthdayMusic");
  const musicToggle = document.getElementById("musicToggle");
  const musicIcon = document.getElementById("musicIcon");
  const musicLabel = document.getElementById("musicLabel");
  const openSurprise = document.getElementById("openSurprise");
  const wishBtn = document.getElementById("wishBtn");
  const wishStatus = document.getElementById("wishStatus");
  const cake = document.querySelector(".birthday-cake");
  const giftStart = document.getElementById("giftStart");
  const voiceSection = document.getElementById("voiceSection");
  const voiceStatus = document.getElementById("voiceStatus");
  const voiceSubtitle = document.getElementById("voiceSubtitle");
  const replayVoice = document.getElementById("replayVoice");

  function setMusicUI(playing) {
    musicToggle.classList.toggle("is-playing", playing);
    musicIcon.textContent = playing ? "Ⅱ" : "♫";
    musicLabel.textContent = playing ? "Playing" : "Music";
  }

  async function startMusic() {
    try {
      await music.play();
      setMusicUI(true);
      return true;
    } catch {
      setMusicUI(false);
      musicLabel.textContent = "Tap Music";
      return false;
    }
  }

  function stopMusic() {
    music.pause();
    music.currentTime = 0;
    setMusicUI(false);
  }

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function revealOnScroll() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.14 });

    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  }

  function startVoice() {
    stopMusic();
    document.body.classList.add("voice-mode");
    voiceSection.scrollIntoView({ behavior: "smooth", block: "center" });
    voiceSection.classList.add("speaking");
    voiceStatus.textContent = "Speaking...";
    voiceSubtitle.textContent = "";

    VoiceMessage.speak((sentence, done) => {
      if (done) {
        voiceSection.classList.remove("speaking");
        voiceStatus.textContent = "Message complete ♡";
        voiceSubtitle.textContent = "Happy Birthday, Mela. 🎂";
      } else {
        voiceSubtitle.textContent = sentence;
      }
    });
  }

  openSurprise.addEventListener("click", async () => {
    BirthdayFX.launchConfetti(120);
    await startMusic();
    scrollTo("birthday");
  });

  musicToggle.addEventListener("click", async () => {
    if (music.paused) await startMusic();
    else {
      music.pause();
      setMusicUI(false);
    }
  });

  wishBtn.addEventListener("click", () => {
    if (cake.classList.contains("blown")) return;
    cake.classList.add("blown");
    wishStatus.textContent = "Wish made. ✨";
    BirthdayFX.launchConfetti(70);
    setTimeout(() => scrollTo("finalMessage"), 1200);
  });

  giftStart.addEventListener("click", () => GiftExperience.start());
  document.addEventListener("gift:complete", startVoice);
  replayVoice.addEventListener("click", startVoice);

  music.addEventListener("play", () => setMusicUI(true));
  music.addEventListener("pause", () => setMusicUI(false));

  revealOnScroll();
  BirthdayFX.setupMemoryVideos();

  window.addEventListener("load", () => {
    setTimeout(() => document.querySelector("#welcome .reveal")?.classList.add("visible"), 150);
  });
})();
