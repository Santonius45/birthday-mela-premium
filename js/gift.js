// The intentionally annoying four-layer gift sequence.
// No visible "Gift 1 of 4" counter is shown on purpose.
const GiftExperience = (() => {
  const TOTAL = 4;
  let clickCount = 0;

  const giftSection = document.getElementById("giftSection");
  const giftBox = document.getElementById("giftBox");
  const giftTitle = document.getElementById("giftTitle");
  const giftHint = document.getElementById("giftHint");

  const hints = [
    ["Aku punya sesuatu untukmu.", "Harusnya ini yang terakhir... kan? 😏"],
    ["Oh... bukan yang ini.", "Tapi sayang sekali kamu sudah klik. Klik Lagi dong 😂"],
    ["Hahaha Masih Zonk", "Sedikit lagi. Sabar ya. 😂"],
    ["HAHAHA, Masih Kenak Prank Lagi 😂", "Real. Nggak ada jebakan lagi. Tolong Di Klik 🎁"]
  ];

  function update() {
    const current = Math.min(clickCount + 1, TOTAL);
    giftTitle.textContent = hints[current - 1][0];
    giftHint.textContent = hints[current - 1][1];
  }

  function start() {
    clickCount = 0;
    giftBox.classList.remove("opening");
    giftBox.style.transform = "";
    update();
    giftSection.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function openGift() {
    if (clickCount >= TOTAL) return;

    giftBox.classList.remove("opening");
    void giftBox.offsetWidth;
    giftBox.classList.add("opening");
    clickCount++;

    if (clickCount < TOTAL) {
      const scale = [0.86, 0.72, 0.58][clickCount - 1];
      setTimeout(() => {
        giftBox.style.transform = `scale(${scale})`;
        update();
      }, 520);
      return;
    }

    giftBox.style.transform = "scale(.46)";
    giftTitle.textContent = "Nah... ketemu juga. 🎁";
    giftHint.textContent = "Sekarang, dengarkan baik-baik.";
    setTimeout(() => {
      document.dispatchEvent(new CustomEvent("gift:complete"));
    }, 900);
  }

  giftBox.addEventListener("click", openGift);
  return { start };
})();
