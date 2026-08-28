const VoiceMessage = (() => {
  const audio = document.getElementById("voiceAudio");

  function speak(onSentence) {
    if (!audio) {
      console.error("Element #voiceAudio tidak ditemukan.");
      onSentence?.("", true);
      return;
    }

    // Mulai MP3 dari awal
    audio.currentTime = 0;

    // Saat MP3 mulai
    audio.onplay = () => {
      onSentence?.("", false);
    };

    // Saat MP3 selesai
    audio.onended = () => {
      onSentence?.("", true);
    };

    // Jika MP3 gagal
    audio.onerror = () => {
      console.error("Gagal memuat voice MP3.");
      onSentence?.("", true);
    };

    audio.play().catch(error => {
      console.error("Gagal memutar voice MP3:", error);
    });
  }

  function stop() {
    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;
  }

  return {
    speak,
    stop
  };
})();