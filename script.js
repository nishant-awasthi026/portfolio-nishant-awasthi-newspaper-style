// Loading Animation
var td = gsap.timeline();

function LoadingPage() {
    td.from(".line h1", {
        y: 150,
        stagger: 0.2,
        duration: 1,
        delay: 0.6
    });

    gsap.from(".counter", {
        opacity: 0,
        delay: 1,
        onStart: function () {
            let countelem = document.getElementById("count");
            let grow = 0;

            let interval = setInterval(() => {
                if (grow <= 100) {
                    countelem.innerHTML = grow++;
                } else {
                    clearInterval(interval);
                }
            }, 24);
        }
    });

    td.to("#loader", {
        y: -1024,
        stagger: 0.2,
        duration: 1,
        delay: 2,
        ease: "power1.inOut",
        onComplete: function () {
            // Initialize scroll animations after loader
            initScrollAnimations();
            initScrollProgress();
        }
    });
}

LoadingPage();

// Custom Cursor
document.addEventListener('mousemove', (track_crsr) => {
    gsap.to('#crsr', {
        duration: 0.2,
        x: track_crsr.clientX,
        y: track_crsr.clientY
    });
});

// Hide cursor on mobile
if (window.innerWidth <= 768) {
    const cursor = document.getElementById('crsr');
    if (cursor) {
        cursor.style.display = 'none';
    }
}

// Navigation Smooth Scroll
document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.nav-link');
    const logoHome = document.getElementById('logo-home');

    // Function to scroll to element
    function scrollToElement(element) {
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - 0; // No offset
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target');
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                scrollToElement(targetElement);
            }
        });
    });

    // Logo scroll to top
    if (logoHome) {
        logoHome.addEventListener('click', function () {
            window.scrollTo({ 
                top: 0, 
                behavior: 'smooth' 
            });
        });
    }
});

// Scroll Progress Bar
function initScrollProgress() {
    // Create progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Scroll Animations
function initScrollAnimations() {
    // Check if ScrollTrigger is available
    if (typeof ScrollTrigger === 'undefined') {
        console.log('ScrollTrigger not loaded, skipping animations');
        return;
    }

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Animate project cards
    gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.from(card, {
            opacity: 0,
            y: 30,
            duration: 0.8,
            delay: i * 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // Animate achievement cards
    gsap.utils.toArray('.achievement-card').forEach((card, i) => {
        gsap.from(card, {
            opacity: 0,
            x: -30,
            duration: 0.8,
            delay: i * 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // Animate skill categories
    gsap.utils.toArray('.skill-category').forEach((category, i) => {
        gsap.from(category, {
            opacity: 0,
            y: 20,
            duration: 0.6,
            delay: i * 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: category,
                start: "top 90%",
                toggleActions: "play none none reverse"
            }
        });
    });
}

// Register GSAP plugins
if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }
    if (typeof ScrollToPlugin !== 'undefined') {
        gsap.registerPlugin(ScrollToPlugin);
    }
}

// Mobile Menu Functionality
document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.querySelector('.hamburger-menu');
    const menuOverlay = document.getElementById('mobile-menu-overlay');
    const closeMenu = document.querySelector('.close-menu');
    const mobileNavLinks = document.querySelectorAll('#mobile-menu-overlay .mobile-nav-link');

    // Open menu
    if (hamburger) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            if (menuOverlay) {
                menuOverlay.classList.toggle('active');
                document.body.style.overflow = menuOverlay.classList.contains('active') ? 'hidden' : '';
            }
        });
    }

    // Close menu
    if (closeMenu) {
        closeMenu.addEventListener('click', function () {
            if (hamburger) hamburger.classList.remove('active');
            if (menuOverlay) {
                menuOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Close menu when clicking nav links
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function () {
            if (hamburger) hamburger.classList.remove('active');
            if (menuOverlay) {
                menuOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Close menu when clicking outside
    if (menuOverlay) {
        menuOverlay.addEventListener('click', function (e) {
            if (e.target === menuOverlay) {
                if (hamburger) hamburger.classList.remove('active');
                menuOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});
