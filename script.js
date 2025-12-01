// Navbar burger toggle
const burger = document.querySelector('.burger');
const nav = document.querySelector('nav ul');

burger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Smooth scroll
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
        if(nav.classList.contains('active')) {
            nav.classList.remove('active');
        }
    });
});

// Contact form submission
const form = document.getElementById('contact-form');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    form.reset();
});
// Animate skill bars when scrolling into view
const skills = document.querySelectorAll('.skill-level');

function animateSkills() {
    skills.forEach(skill => {
        skill.style.width = skill.style.width; // triggers animation
    });
}

window.addEventListener('scroll', () => {
    const section = document.getElementById('about');
    const sectionPos = section.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.2;

    if(sectionPos < screenPos) {
        animateSkills();
    }
});
