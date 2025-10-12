document.addEventListener('DOMContentLoaded', () => {
    /* ===== Theme Toggle ===== */
    const themeToggle = document.getElementById('themeToggle');
    if(localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
  
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    });
  
    /* ===== Dashboard Pop / Streak / Confetti ===== */
    const cards = document.querySelectorAll('.card');
    const popup = document.getElementById('popup');
    const popupMessage = document.getElementById('popupMessage');
    const streakCard = document.getElementById('streakCard');
    const streakCountElem = document.getElementById('streakCount');
    let streaks = 0;
  
    function launchConfetti(){
      const canvas = document.getElementById('confetti');
      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const particles = Array.from({length:100}, ()=>{
        return {x: Math.random()*canvas.width, y: Math.random()*canvas.height- canvas.height, size: Math.random()*6+4, color: `hsl(${Math.random()*360},70%,70%)`, speed: Math.random()*3+2};
      });
  
      let frames = 0;
      const interval = setInterval(()=>{
        ctx.clearRect(0,0,canvas.width,canvas.height);
        particles.forEach(p=>{
          p.y += p.speed;
          if(p.y>canvas.height) p.y=-10;
          ctx.fillStyle=p.color;
          ctx.beginPath();
          ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
          ctx.fill();
        });
        frames++;
        if(frames>50){clearInterval(interval); ctx.clearRect(0,0,canvas.width,canvas.height);}
      },16);
    }
  
    cards.forEach(card=>{
      card.addEventListener('click', ()=>{
        const isStreak = card.id==='streakCard';
        cards.forEach(c=>c.classList.remove('pop'));
        card.classList.add('pop');
        popupMessage.textContent = card.dataset.message;
        popup.style.display='block';
        setTimeout(()=>popup.style.display='none',2500);
  
        if(isStreak){
          streaks++;
          streakCountElem.textContent = streaks;
          streakCard.classList.add('ripple-animate');
          launchConfetti();
          setTimeout(()=>streakCard.classList.remove('ripple-animate'),700);
        }
      });
    });
  });
  