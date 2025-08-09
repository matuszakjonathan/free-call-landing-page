const toggle = document.getElementById('lang-toggle');
const fr = document.querySelector('.lang-fr');
const en = document.querySelector('.lang-en');

toggle.addEventListener('click', () => {
  if (fr.style.display === 'none') {
    fr.style.display = '';
    en.style.display = 'none';
    toggle.textContent = 'EN';
  } else {
    fr.style.display = 'none';
    en.style.display = '';
    toggle.textContent = 'FR';
  }
});
