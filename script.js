// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('navbar');

if(menuToggle){
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
}

// Scroll to section (optional for buttons)
function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}
