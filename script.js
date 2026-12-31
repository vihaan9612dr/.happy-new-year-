// PERSONALISE THESE DETAILS before sharing your website.
const CONFIG = {
  partnerName: "My Favourite Person",
  // Edit the letter and gift message below to make them yours.
  letter: "Thank you for being part of my story. You made this year sweeter in ways I can't fully put into words. I hope the new year brings you happiness, peace, beautiful surprises and countless reasons to smile. Whatever the next chapter holds, I'm grateful for every little moment with you. Here's to more memories together. ❤️",
  gift: "More laughter, more late-night talks, more little adventures, and a thousand reasons to choose happiness together. Happy New Year, my favourite human. ❤️",
  // India time: January 1, 2027 at 00:00 IST.
  newYear: "2027-01-01T00:00:00+05:30"
};

document.getElementById("partnerName").textContent = CONFIG.partnerName;
document.getElementById("letterMessage").textContent = CONFIG.letter;
document.getElementById("giftText").textContent = CONFIG.gift;

document.getElementById("beginBtn").addEventListener("click", () => {
  document.getElementById("memories").scrollIntoView({behavior:"smooth"});
});
document.getElementById("letterBtn").addEventListener("click", e => {
  const letter = document.getElementById("letterText");
  letter.hidden = !letter.hidden;
  e.currentTarget.textContent = letter.hidden ? "Open your letter ♡" : "Close your letter ♡";
});
document.getElementById("giftBtn").addEventListener("click", e => {
  e.currentTarget.classList.add("open");
  document.getElementById("giftMessage").hidden = false;
  document.querySelector(".gift-hint").textContent = "A little wish, just for you ♡";
});

const target = new Date(CONFIG.newYear).getTime();
function updateCountdown(){
  let diff = Math.max(0, target - Date.now());
  const d = Math.floor(diff/86400000); diff %= 86400000;
  const h = Math.floor(diff/3600000); diff %= 3600000;
  const m = Math.floor(diff/60000); const s = Math.floor((diff%60000)/1000);
  const pad = n => String(n).padStart(2,"0");
  document.getElementById("days").textContent = pad(d);
  document.getElementById("hours").textContent = pad(h);
  document.getElementById("minutes").textContent = pad(m);
  document.getElementById("seconds").textContent = pad(s);
  if(Date.now() >= target) document.getElementById("countdownCaption").textContent = "Happy New Year 2027! Here's to more us. ❤️";
}
updateCountdown(); setInterval(updateCountdown,1000);

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
musicBtn.addEventListener("click", async () => {
  try {
    if(music.paused){ await music.play(); musicBtn.innerHTML = "♫ <span>Pause our song</span>"; }
    else { music.pause(); musicBtn.innerHTML = "♫ <span>Play our song</span>"; }
  } catch(err) { alert("Add your-song MP3 as assets/our-song.mp3, then tap play again."); }
});

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let particles = [], animating = false;
function resizeCanvas(){ const r=canvas.getBoundingClientRect(); canvas.width=r.width*devicePixelRatio; canvas.height=r.height*devicePixelRatio; ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0); }
window.addEventListener("resize",resizeCanvas); resizeCanvas();
function burst(x,y){
  for(let i=0;i<55;i++){const a=Math.random()*Math.PI*2, speed=1+Math.random()*3.4;particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:55+Math.random()*25,max:80,size:1.5+Math.random()*2.5});}
}
function frame(){
  const w=canvas.clientWidth,h=canvas.clientHeight;ctx.clearRect(0,0,w,h);
  particles=particles.filter(p=>p.life>0);
  for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.99;p.life--;ctx.globalAlpha=p.life/p.max;ctx.fillStyle=["#e88daf","#f7c7d8","#d7a9d9","#fff0c9"][Math.floor(p.x+p.y)%4];ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();}
  ctx.globalAlpha=1;
  if(particles.length){requestAnimationFrame(frame)}else{animating=false}
}
function launch(){
  resizeCanvas();const w=canvas.clientWidth,h=canvas.clientHeight;
  burst(w*.25,h*.3);burst(w*.72,h*.25);burst(w*.5,h*.48);
  if(!animating){animating=true;requestAnimationFrame(frame)}
}
document.getElementById("celebrateBtn").addEventListener("click",launch);
if(Date.now()>=target) setTimeout(launch,700);
