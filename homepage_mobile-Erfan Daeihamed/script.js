const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

hamburger.addEventListener('click', () => {
  if(mobileNav.style.display === 'flex'){
    mobileNav.style.display = 'none';
  } else {
    mobileNav.style.display = 'flex';
  }
});
