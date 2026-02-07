// ===================================
// PORTFOLIO INTERACTIVE ELEMENTS
// ===================================

document.addEventListener('DOMContentLoaded', function () {
    // Add playful letter animation to portfolio title
    animatePortfolioTitle();

    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Hamburger Menu Toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navOverlay = document.querySelector('.nav-overlay');
    let menuOpen = false;

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            if (!menuOpen) {
                menuBtn.classList.add('open');
                navOverlay.classList.add('open');
                menuOpen = true;
            } else {
                menuBtn.classList.remove('open');
                navOverlay.classList.remove('open');
                menuOpen = false;
            }
        });
    }

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('open');
            navOverlay.classList.remove('open');
            menuOpen = false;
        });
    });

    // Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in-section');
        observer.observe(section);
    });
});

// Animate Portfolio Title - Make each letter slightly different
function animatePortfolioTitle() {
    const title = document.querySelector('.portfolio-title');
    if (!title) return;

    const text = title.textContent;
    title.innerHTML = '';

    // Wrap each letter in a span for individual animation
    text.split('').forEach((letter, index) => {
        const span = document.createElement('span');
        span.textContent = letter;
        span.style.display = 'inline-block';
        span.style.animation = `letterFloat 3s ease-in-out ${index * 0.1}s infinite`;

        // Random slight rotation for playful effect
        const randomRotation = (Math.random() - 0.5) * 8;
        span.style.transform = `rotate(${randomRotation}deg)`;

        title.appendChild(span);
    });
}

// Add CSS for letter animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes letterFloat {
        0%, 100% {
            transform: translateY(0px) rotate(var(--rotation, 0deg));
        }
        50% {
            transform: translateY(-8px) rotate(var(--rotation, 0deg));
        }
    }
    
    .portfolio-title span {
        --rotation: 0deg;
    }
`;
document.head.appendChild(style);


// Add hover effect enhancement
const characterContainer = document.querySelector('.character-illustration');
if (characterContainer) {
    characterContainer.addEventListener('mousemove', function (e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    characterContainer.addEventListener('mouseleave', function () {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
}
