/*----------------------------- toggle icon navbar ---------------------------*/
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-bars');
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

/*----------------------------- scroll section active list ---------------------------*/
let sections = document.querySelectorAll('section');
let navlinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navlinks.forEach(link => {
                link.classList.remove('active');
                document.querySelector('header nav a[href*="' + id + '"]').classList.add('active');
            });
        }
    });

    /*----------------------------- sticky navbar ---------------------------*/
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    /*----------------------------- remove toggle icon and navbar ---------------------------*/
    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};

/*----------------------------- remove toggle icon and navbar ---------------------------*/
ScrollReveal(({
    distance: '80px',
    duration: 2000,
    delay: 200,
}));

ScrollReveal().reveal('.home-content, heading', {origin: 'top'});
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', {origin: 'buttom'});
ScrollReveal().reveal('.home-contact h1, .about-img', {origin: 'left'});
ScrollReveal().reveal('.home-contact p, .about-content', {origin: 'right'});

/*----------------------------- typed js ---------------------------*/
const typed = new Typed('.multiple-text',{
    strings: ['Web Developer', 'Web Designer',],
    typeSpeed: 70,
    backSpeed: 70,
    backDelay: 1000,
    loop: true,
});


const portfolioBoxes = document.querySelectorAll('.portfolio-box');

portfolioBoxes.forEach((box, index) => {
    box.addEventListener('click', () => {
        // Har project ka alag link
        if (index === 0) {
            window.open("https://elearning-frontend-chi.vercel.app/", "_blank");
        } 
        else if (index === 1) {
            window.open("https://your-project2-link.com", "_blank");
        } 
        else if (index === 2) {
            window.open("https://your-project3-link.com", "_blank");
        }
    });
});