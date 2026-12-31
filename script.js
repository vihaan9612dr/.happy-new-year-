
// PERSONAL DETAILS
const CONFIG = {
  partnerName: "Meri pyaari laaddoo🤌🏻",

  letter: `My sweetest Laddoo, my Gudda ❤️

241 days... and still, you make my heart feel the same little excitement that I felt when everything was new between us.

Sometimes I go back in my memories and smile at the little moments we have shared. But there's one memory that will always have a special place in my heart.

Our second date, that café, and that hug...

I don't know if you realise how special that moment was for me. For a little while, everything else just faded away. I only wanted to hold you a little longer and remember that feeling forever.

It wasn't just a hug for me. It was one of those moments when my heart quietly realised how much you were beginning to mean to me.

Laddoo, you have become my favourite notification, my favourite thought and one of the biggest reasons behind my random smiles.

I know we won't have perfect days every day. Sometimes we'll disagree, sometimes things might get difficult, but I hope we never stop choosing each other, understanding each other and holding on to what we have.

I want more café dates, more silly conversations, more hugs, more photographs, more adventures and countless little memories with you.

As we welcome 2027, I don't wish for a perfect love story. I wish for our love story — real, warm, beautiful and ours.

Thank you for being my Laddoo, my Gudda and my favourite person.

If I could relive one moment, I'd happily go back to that second date and hug you all over again.

241 days completed... and my heart still wants a lifetime with you.

I love you, Gudda. ❤️

Forever yours. 💗`,

  gift: `My Laddoo ❤️

If I could gift you one thing this New Year, it would be the ability to see yourself through my eyes. Then you'd know how precious you are to me.

241 days were beautiful. Imagine how beautiful forever could be.

I promise to keep choosing you, even on difficult days.

And if I could relive one moment, I'd choose that café hug all over again.

Close your eyes, Gudda. Imagine I'm hugging you right now. 🤗`,

  newYear: "Happy New Year 2027, My Laddoo! ❤️"
};


// SHOW PERSONAL DETAILS
document.addEventListener("DOMContentLoaded", () => {

  const partner = document.getElementById("partnerName");
  const letter = document.getElementById("letterMessage");
  const gift = document.getElementById("giftText");

  if (partner) partner.textContent = CONFIG.partnerName;
  if (letter) letter.textContent = CONFIG.letter;
  if (gift) gift.textContent = CONFIG.gift;


  // OPEN OUR STORY
  document.getElementById("beginBtn")?.addEventListener("click", () => {
    document.getElementById("memories")?.scrollIntoView({
      behavior: "smooth"
    });
  });


  // MUSIC PLAY / PAUSE
  const music = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicBtn");

  musicBtn?.addEventListener("click", async () => {
    if (!music) return;

    try {
      if (music.paused) {
        await music.play();
        musicBtn.innerHTML = "♫ <span>Pause our song</span>";
        musicBtn.setAttribute("aria-label", "Pause music");
      } else {
        music.pause();
        musicBtn.innerHTML = "♫ <span>Play our song</span>";
        musicBtn.setAttribute("aria-label", "Play music");
      }
    } catch (error) {
      musicBtn.innerHTML = "♫ <span>Tap to play again</span>";
    }
  });


  // OPEN / CLOSE LOVE LETTER
  const letterBtn = document.getElementById("letterBtn");
  const letterText = document.getElementById("letterText");

  letterBtn?.addEventListener("click", () => {
    if (!letterText) return;

    letterText.hidden = !letterText.hidden;
    letterBtn.textContent = letterText.hidden
      ? "Open your letter ♡"
      : "Close your letter ♡";

    if (!letterText.hidden) {
      letterText.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  });


  // NEW YEAR COUNTDOWN — INDIA TIME
  const targetDate = new Date("2027-01-01T00:00:00+05:30").getTime();

  function updateCountdown() {
    const now = Date.now();
    let difference = targetDate - now;

    const caption = document.getElementById("countdownCaption");

    if (difference <= 0) {
      ["days", "hours", "minutes", "seconds"].forEach(id => {
        const element = document.getElementById(id);
        if (element) element.textContent = "00";
      });

      if (caption) {
        caption.textContent = CONFIG.newYear + " 🎉";
      }
      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    difference %= 1000 * 60 * 60 * 24;

    const hours = Math.floor(difference / (1000 * 60 * 60));
    difference %= 1000 * 60 * 60;

    const minutes = Math.floor(difference / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    const values = { days, hours, minutes, seconds };

    Object.entries(values).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) {
        element.textContent = String(value).padStart(2, "0");
      }
    });
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);


  // OPEN SURPRISE GIFT
  const giftBtn = document.getElementById("giftBtn");
  const giftMessage = document.getElementById("giftMessage");

  giftBtn?.addEventListener("click", () => {
    if (!giftMessage) return;

    giftMessage.hidden = !giftMessage.hidden;
    giftBtn.classList.toggle("gift-open", !giftMessage.hidden);

    const hint = document.querySelector(".gift-hint");

    if (hint) {
      hint.textContent = giftMessage.hidden
        ? "Tap the gift to open it"
        : "A little hug, just for you 🤗";
    }

    if (!giftMessage.hidden) {
      giftMessage.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  });


  // FIREWORKS
  const canvas = document.getElementById("fireworks");
  const celebrateBtn = document.getElementById("celebrateBtn");

  if (canvas && celebrateBtn) {
    const ctx = canvas.getContext("2d");
    let particles = [];
    let animationRunning = false;

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, rect.width);
      canvas.height = Math.max(1, rect.height);
    }

    function burst(x, y) {
      for (let i = 0; i < 55; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 65 + Math.random() * 25,
          size: Math.random() * 3 + 1,
          color: ["#ff78ad", "#ffc1d9", "#f8d477", "#ffffff", "#c9a5ff"][
            Math.floor(Math.random() * 5)
          ]
        });
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.life--;

        ctx.globalAlpha = Math.max(0, p.life / 85);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      particles = particles.filter(p => p.life > 0);

      if (particles.length > 0) {
        requestAnimationFrame(animate);
      } else {
        animationRunning = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    celebrateBtn.addEventListener("click", () => {
      resizeCanvas();

      burst(canvas.width * 0.25, canvas.height * 0.35);
      burst(canvas.width * 0.5, canvas.height * 0.25);
      burst(canvas.width * 0.75, canvas.height * 0.4);

      if (!animationRunning) {
        animationRunning = true;
        animate();
      }
    });

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
  }

});
