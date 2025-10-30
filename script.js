// === Animación de burbujas dinámicas ===
const numBubbles = 40;
const container = document.querySelector('.bubbles');

for (let i = 0; i < numBubbles; i++) {
  const b = document.createElement('div');
  b.classList.add('bubble');
  const size = Math.random() * 60 + 20;
  b.style.width = `${size}px`;
  b.style.height = `${size}px`;
  b.style.left = `${Math.random() * 100}%`;
  b.style.animationDuration = `${8 + Math.random() * 8}s`;
  b.style.animationDelay = `${Math.random() * 5}s`;
  container.appendChild(b);
}

// === Interacción con el mouse (opcional) ===
document.addEventListener('mousemove', e => {
  document.querySelectorAll('.bubble').forEach(b => {
    const dx = e.clientX - b.offsetLeft;
    const dy = e.clientY - b.offsetTop;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 150) {
      const angle = Math.atan2(dy, dx);
      const moveX = Math.cos(angle) * -25;
      const moveY = Math.sin(angle) * -25;
      b.style.transform = `translate(${moveX}px, ${moveY}px)`;
    } else {
      b.style.transform = '';
    }
  });
});

// === Banner de cookies ===
if (!localStorage.getItem('cookiesAccepted')) {
  document.getElementById('cookie-banner').style.display = 'block';
}

document.getElementById('accept-cookies').addEventListener('click', () => {
  localStorage.setItem('cookiesAccepted', 'true');
  document.getElementById('cookie-banner').style.display = 'none';
});
