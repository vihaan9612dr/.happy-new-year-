// Our Little Universe — complete interactions + midnight celebration
const CONFIG = {
  partnerName: "Laddoo ❤️",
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

document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  if ($('partnerName')) $('partnerName').textContent = CONFIG.partnerName;
  if ($('letterMessage')) $('letterMessage').textContent = CONFIG.letter;
  if ($('giftText')) $('giftText').textContent = CONFIG.gift;

  $('beginBtn')?.addEventListener('click', async () => {
  const music = $('bgMusic');
  const musicBtn = $('musicBtn');

  try {
    await music.play();
    musicBtn.innerHTML = '♫ <span>Pause our song</span>';
    musicBtn.setAttribute('aria-label', 'Pause music');
  } catch (error) {
    console.log('Tap Play our song to start music');
  }
// Floating heart explosion 💗
const heartStyle = document.createElement('style');
heartStyle.textContent = `
.flying-heart {
  position: fixed;
  z-index: 99999;
  pointer-events: none;
  font-size: 22px;
  animation: heartFly 2s ease-out forwards;
}
@keyframes heartFly {
  0% {
    transform: translate(0, 0) scale(0.5) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translate(var(--x), var(--y)) scale(1.5) rotate(360deg);
    opacity: 0;
  }
}`;
if (!document.getElementById('heartEffectStyle')) {
  heartStyle.id = 'heartEffectStyle';
  document.head.appendChild(heartStyle);
}

for (let i = 0; i < 35; i++) {
  const heart = document.createElement('span');
  heart.className = 'flying-heart';
  heart.textContent = ['💗', '💕', '💖', '❤️', '💘'][i % 5];

  heart.style.left = '50%';
  heart.style.top = '55%';
  heart.style.setProperty('--x', `${Math.random() * 500 - 250}px`);
  heart.style.setProperty('--y', `${Math.random() * -500 - 50}px`);
  heart.style.animationDelay = `${Math.random() * 0.5}s`;

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 2700);
}
  $('memories')?.scrollIntoView({behavior: 'smooth'});
});

  const music = $('bgMusic'), musicBtn = $('musicBtn');
  musicBtn?.addEventListener('click', async () => {
    if (!music) return;
    try {
      if (music.paused) {
        await music.play();
        musicBtn.innerHTML = '♫ <span>Pause our song</span>';
        musicBtn.setAttribute('aria-label','Pause music');
      } else {
        music.pause();
        musicBtn.innerHTML = '♫ <span>Play our song</span>';
        musicBtn.setAttribute('aria-label','Play music');
      }
    } catch(e) { musicBtn.innerHTML = '♫ <span>Tap to play again</span>'; }
  });

  const letterText = $('letterText'), letterBtn = $('letterBtn');
  letterBtn?.addEventListener('click', () => {
    if (!letterText) return;
    letterText.hidden = !letterText.hidden;
    letterBtn.textContent = letterText.hidden ? 'Open your letter ♡' : 'Close your letter ♡';
    if (!letterText.hidden) letterText.scrollIntoView({behavior:'smooth',block:'nearest'});
  });

  const giftMessage = $('giftMessage'), giftBtn = $('giftBtn');
  giftBtn?.addEventListener('click', () => {
    if (!giftMessage) return;
    giftMessage.hidden = !giftMessage.hidden;
    giftBtn.classList.toggle('open', !giftMessage.hidden);
    const hint = document.querySelector('.gift-hint');
    if (hint) hint.textContent = giftMessage.hidden ? 'Tap the gift to open it' : 'A little hug, just for you 🤗';
    if (!giftMessage.hidden) giftMessage.scrollIntoView({behavior:'smooth',block:'nearest'});
  });

  // Add a full-screen New Year reveal inside the countdown section.
  const section = document.querySelector('.countdown-section');
  const canvas = $('fireworks');
  if (section && canvas) {
    const reveal = document.createElement('div');
    reveal.id = 'newYearReveal';
    reveal.hidden = true;
    reveal.innerHTML = `<div class="ny-content"><p class="ny-kicker">A NEW CHAPTER FOR US</p><h2>HAPPY NEW YEAR<br><em>2027, MY LADDOO!</em> ❤️</h2><p class="ny-message">Somewhere between the stars and the sea, I’m wishing for a thousand more moments with you.</p><p class="ny-sign">I love you, Gudda. ♡</p><button class="ny-replay" type="button">Watch our fireworks again ✨</button></div>`;
    section.appendChild(reveal);

    const ctx = canvas.getContext('2d');
    let particles = [], animationId = null, celebrationStarted = false;
    const resize = () => {
      const r = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(r.width*dpr));
      canvas.height = Math.max(1, Math.floor(r.height*dpr));
      canvas.style.width = r.width+'px'; canvas.style.height = r.height+'px';
      ctx.setTransform(dpr,0,0,dpr,0,0);
    };
    const colors = ['#ff8fbd','#ffd6e7','#ffe7a3','#c7b5ff','#ffffff','#ffb36b'];
    function burst(x,y,count=75) {
      for(let i=0;i<count;i++) {
        const a=Math.PI*2*i/count, speed=1.1+Math.random()*3.7;
        particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:75+Math.random()*35,max:110,size:1.2+Math.random()*2.2,color:colors[Math.floor(Math.random()*colors.length)]});
      }
    }
    function textSparks() {
      // Sparkling letters are drawn as tiny glowing particles, spelling the greeting.
      const w=section.clientWidth, h=section.clientHeight;
      const off=document.createElement('canvas'); off.width=Math.max(1,w); off.height=Math.max(1,h);
      const o=off.getContext('2d');
      o.fillStyle='#fff'; o.textAlign='center'; o.textBaseline='middle';
      o.font=`bold ${Math.max(25,Math.min(58,w*0.105))}px Georgia`;
      o.fillText('HAPPY NEW YEAR',w/2,h*0.22);
      const data=o.getImageData(0,0,off.width,off.height).data;
      for(let y=0;y<off.height;y+=4) for(let x=0;x<off.width;x+=4) {
        if(data[(y*off.width+x)*4+3]>100 && Math.random()>.24) {
          particles.push({x,y,vx:(Math.random()-.5)*.45,vy:-.35-Math.random()*.55,life:120+Math.random()*55,max:175,size:1+Math.random()*1.7,color:colors[Math.floor(Math.random()*colors.length)]});
        }
      }
    }
    function animate() {
      const w=section.clientWidth,h=section.clientHeight;
      ctx.clearRect(0,0,w,h);
      particles.forEach(p=>{
        p.x+=p.vx; p.y+=p.vy; p.vy+=.008; p.life--;
        ctx.globalAlpha=Math.max(0,p.life/p.max);
        ctx.shadowBlur=12; ctx.shadowColor=p.color; ctx.fillStyle=p.color;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill();
      });
      ctx.globalAlpha=1; ctx.shadowBlur=0;
      particles=particles.filter(p=>p.life>0);
      if(particles.length) animationId=requestAnimationFrame(animate); else animationId=null;
    }
    function launchShow() {
      resize(); particles=[];
      const w=section.clientWidth,h=section.clientHeight;
      textSparks();
      for(let i=0;i<9;i++) setTimeout(()=>{burst(w*(.12+Math.random()*.76),h*(.12+Math.random()*.46),65); if(!animationId) animate();},i*430);
      if(!animationId) animate();
    }
    function midnight() {
      if(celebrationStarted) return;
      celebrationStarted=true;
      section.classList.add('midnight-mode');
      reveal.hidden=false;
      const caption=$('countdownCaption'); if(caption) caption.textContent=CONFIG.newYear;
      const title=section.querySelector('h2'); if(title) title.hidden=true;
      section.querySelector('.eyebrow')?.setAttribute('hidden','');
      section.querySelector('.countdown')?.setAttribute('hidden','');
      $('celebrateBtn')?.setAttribute('hidden','');
      launchShow();
    }
    reveal.querySelector('.ny-replay').addEventListener('click',launchShow);
    $('celebrateBtn')?.addEventListener('click',launchShow);
    window.addEventListener('resize',resize);

    const target = new Date('2027-01-01T00:00:00+05:30').getTime();
    function updateCountdown() {
      const diff=target-Date.now();
      if(diff<=0) { ['days','hours','minutes','seconds'].forEach(id=>{if($(id)) $(id).textContent='00';}); midnight(); return; }
      const vals={days:Math.floor(diff/86400000),hours:Math.floor(diff%86400000/3600000),minutes:Math.floor(diff%3600000/60000),seconds:Math.floor(diff%60000/1000)};
      Object.entries(vals).forEach(([id,v])=>{if($(id)) $(id).textContent=String(v).padStart(2,'0');});
    }
    updateCountdown(); setInterval(updateCountdown,1000);
  }
});
