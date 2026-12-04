const button = document.querySelector('.heart-button');
const particles = document.querySelector('.particles');
const scene = document.querySelector('.scene');
const kissEmoji = document.querySelector('.kiss-emoji');
const gameCard = document.querySelector('.game-card');
const gameQuestion = document.querySelector('.game-question');
const gameSuccess = document.querySelector('.game-success');
const yesButton = document.querySelector('.yes-button');
const noButton = document.querySelector('.no-button');
const playAgainButton = document.querySelector('.play-again-button');
const gameFeedback = document.querySelector('.game-feedback');
let noCount = 0;
function burst() {
  button.classList.remove('pulse');
  void button.offsetWidth;
  button.classList.add('pulse');
  for (let i = 0; i < 14; i += 1) {
    const particle = document.createElement('span');
    const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.25;
    const distance = 130 + Math.random() * 120;
    particle.className = 'particle';
    particle.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
    particle.style.setProperty('--ty', `${Math.sin(angle) * distance}px`);
    particle.style.setProperty('--rotation', `${Math.random() * 180 - 90}deg`);
    particle.style.scale = `${0.7 + Math.random() * 0.9}`;
    particles.appendChild(particle);
    particle.addEventListener('animationend', () => particle.remove());
  }
}
button.addEventListener('click', () => {
  const isOpen = button.classList.toggle('open');
  button.setAttribute('aria-pressed', String(isOpen));
  button.setAttribute('aria-label', isOpen ? 'Close the heart' : 'Open the heart');
  kissEmoji.hidden = !isOpen;
  burst();
});
kissEmoji.addEventListener('click', () => {
  scene.classList.add('game-active');
  gameCard.hidden = false;
  yesButton.focus();
});
noButton.addEventListener('click', () => {
  noCount += 1;
  yesButton.style.setProperty('--yes-scale', String(Math.min(1 + noCount * 0.18, 2.4)));
  gameFeedback.textContent = 'Are you sure? The yes button is getting bigger! 💗';
});
yesButton.addEventListener('click', () => {
  gameQuestion.hidden = true;
  gameSuccess.hidden = false;
  playAgainButton.focus();
});
playAgainButton.addEventListener('click', () => {
  noCount = 0;
  yesButton.style.setProperty('--yes-scale', '1');
  gameFeedback.textContent = '';
  gameSuccess.hidden = true;
  gameQuestion.hidden = false;
  yesButton.focus();
});
setInterval(() => {
  if (!scene.classList.contains('game-active') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    burst();
  }
}, 4400);

