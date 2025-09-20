document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    const navbar = header.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

});