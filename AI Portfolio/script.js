const themeToggle = document.getElementById('themeToggle');
const year = document.getElementById('year');
const revealEls = document.querySelectorAll('.reveal');
const chips = document.querySelectorAll('.chip');
const chatWindow = document.getElementById('chatWindow');

year.textContent = new Date().getFullYear();

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  document.body.classList.add('light');
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach((el) => observer.observe(el));

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const userBubble = document.createElement('div');
    userBubble.className = 'bubble user';
    userBubble.textContent = chip.textContent;

    const aiBubble = document.createElement('div');
    aiBubble.className = 'bubble ai';
    aiBubble.textContent = chip.dataset.answer;

    chatWindow.appendChild(userBubble);
    chatWindow.appendChild(aiBubble);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  });
});
