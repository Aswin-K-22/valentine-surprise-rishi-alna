// ================================
//  NO BUTTON ESCAPES + PAGE SWITCH
// ================================

const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const page1  = document.getElementById('page1');
const page2  = document.getElementById('page2');

// ── Make NO button impossible to click ──
function moveNoButton(e) {
  const btn = noBtn;
  const container = document.body;

  const maxX = container.clientWidth  - btn.offsetWidth  - 40;
  const maxY = container.clientHeight - btn.offsetHeight - 40;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  btn.style.position = 'absolute';
  btn.style.left     = randomX + 'px';
  btn.style.top      = randomY + 'px';
  btn.style.transform = 'scale(1.1)';
  
  setTimeout(() => {
    btn.style.transform = 'scale(1)';
  }, 300);
}

// Trigger movement on many events
['mouseover', 'mouseenter', 'mousemove', 'mousedown', 'touchstart'].forEach(evt => {
  noBtn.addEventListener(evt, moveNoButton);
});

// Also move when trying to chase it fast
document.addEventListener('mousemove', (e) => {
  const rect = noBtn.getBoundingClientRect();
  const distance = Math.hypot(
    e.clientX - (rect.left + rect.width/2),
    e.clientY - (rect.top  + rect.height/2)
  );
  
  if (distance < 80) {
    moveNoButton();
  }
});

// ── YES button → show celebration ──
yesBtn.addEventListener('click', () => {
  page1.classList.remove('active');
  page2.classList.add('active');

  // Start floating hearts
  createHearts();
});

// ── Floating hearts animation ──
function createHearts() {
  const container = document.querySelector('.floating-hearts');
  
  setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = ['❤️','💖','💕','💗','💞'][Math.floor(Math.random()*5)];
    
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 6 + 8) + 's'; // 8–14 seconds
    heart.style.fontSize = (Math.random() * 1.2 + 1.1) + 'rem';
    
    container.appendChild(heart);
    
    // remove after animation
    setTimeout(() => heart.remove(), 15000);
  }, 400);   // new heart every ~400ms
}