const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('navbar');

if(menuToggle){
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
}
function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}
