const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const modalClose = document.getElementById('modalClose');

function showModal(title, message){
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  modal.classList.add('visible');
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden','false');
}

function hideModal(){
  modal.classList.remove('visible');
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden','true');
}

modalClose.addEventListener('click', hideModal);
modal.addEventListener('click', (e) => { if (e.target === modal) hideModal(); });

const btnLogin = document.getElementById('btnLogin');
const btnSignup = document.getElementById('btnSignup');
const btnRegister = document.getElementById('btnRegister');
const btnLearnMore = document.getElementById('btnLearnMore');
const btnDemo = document.getElementById('btnDemo');

btnLogin.addEventListener('click', () => {
  showModal('Login', 'This is a demo login modal — implement with backend auth for production.');
});

btnSignup.addEventListener('click', () => {
  showModal('Sign Up', 'Sign up successful! Check your email for next steps.');
});

btnRegister.addEventListener('click', () => {
  document.getElementById('faq').scrollIntoView({ behaviour: 'smooth' });
  showModal('Registered', 'Thanks for your interest! We just scrolled to FAQ for more info.');
});

btnLearnMore.addEventListener('click', () => {
  showModal('Learn More', 'Explore our premium program in the next step — coming soon.');
});

btnDemo.addEventListener('click', () => {
  showModal('Demo Request', 'Thanks! A demo request has been queued and will be handled within 24 hours.');
});

const subscribeForm = document.getElementById('subscribeForm');
subscribeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.getElementById('newsletterEmail').value.trim();
  if (!email) {
    showModal('Oops', 'Please enter a valid email address.');
    return;
  }
  showModal('Subscribed', `Subscribed successfully with ${email}!`);
  subscribeForm.reset();
});

const colorLoop = ['#4caf50', '#1e88e5', '#8e24aa', '#f57c00'];
let colorIdx = 0;
setInterval(() => {
  document.querySelectorAll('.btn-green').forEach(btn => {
    btn.style.background = colorLoop[colorIdx];
    btn.style.borderColor = colorLoop[colorIdx];
  });
  colorIdx = (colorIdx + 1) % colorLoop.length;
}, 3500);

document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
