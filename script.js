// Theme toggle using localStorage
const themeToggle = document.getElementById('theme-toggle');
function applyTheme(theme){
  if(theme === 'dark') document.body.classList.add('dark');
  else document.body.classList.remove('dark');
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}
const saved = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(saved);
themeToggle.addEventListener('click', ()=>{
  const next = document.body.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem('theme', next);
  applyTheme(next);
});

// Simple contact form handling (no network request)
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  if(!name){ status.textContent = 'Please enter your name.'; return }
  if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ status.textContent = 'Please enter a valid email.'; return }
  status.textContent = 'Sending...';
  setTimeout(()=>{
    status.textContent = 'Message sent — thank you!';
    form.reset();
  }, 800);
});

document.querySelectorAll(".todo-item").forEach(item => {
  item.addEventListener("click", function () {
    this.classList.toggle("completed");
  });
});