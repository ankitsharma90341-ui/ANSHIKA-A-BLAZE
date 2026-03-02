/* =====================================================
   A BLAZE — Premium Gym Supplement Brand
   JavaScript | Animations, Interactions & Effects
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
    /* ===================== LOADING SCREEN ===================== */
    const loader = document.getElementById('loader');

    window.addEventListener('load', () => {
        // Wait for the bar animation to finish, then fade out
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 2200);
    });

    // Prevent scrolling while loading
    document.body.style.overflow = 'hidden';

    /* ===================== ANIMATED NAVBAR ===================== */
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    // Scroll-based navbar background
    const handleNavScroll = () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleNavScroll);
    handleNavScroll(); // Initial check

    // Hamburger toggle for mobile
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close mobile menu when link clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    /* ===================== SMOOTH SCROLL ===================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80; // navbar height
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    /* ===================== SCROLL REVEAL ANIMATION ===================== */
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        scrollRevealElements.forEach((el, index) => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - revealPoint) {
                // Stagger the animation based on sibling position
                const parent = el.parentElement;
                const siblings = parent ? [...parent.children].filter(c => c.classList.contains('scroll-reveal')) : [];
                const siblingIndex = siblings.indexOf(el);
                const delay = siblingIndex >= 0 ? siblingIndex * 0.1 : 0;

                el.style.transitionDelay = `${delay}s`;
                el.classList.add('revealed');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    // Initial check after loader hides
    setTimeout(revealOnScroll, 2400);

    /* ===================== PARALLAX EFFECT ===================== */
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    const handleParallax = () => {
        const scrollY = window.scrollY;
        parallaxElements.forEach(el => {
            const speed = parseFloat(el.dataset.parallax);
            el.style.transform = `translateY(${scrollY * speed}px)`;
        });
    };

    window.addEventListener('scroll', handleParallax);

    /* ===================== ANIMATED COUNTERS ===================== */
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    const animateCounters = () => {
        if (countersAnimated) return;

        const aboutSection = document.getElementById('about');
        if (!aboutSection) return;

        const sectionTop = aboutSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight - 150) {
            countersAnimated = true;

            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000; // ms
                const step = target / (duration / 16); // ~60fps
                let current = 0;

                const updateCounter = () => {
                    current += step;
                    if (current >= target) {
                        stat.textContent = target;
                    } else {
                        stat.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    }
                };

                requestAnimationFrame(updateCounter);
            });
        }
    };

    window.addEventListener('scroll', animateCounters);

    /* ===================== PRODUCT CARD TILT ===================== */
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    /* ===================== BUTTON RIPPLE EFFECT ===================== */
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            // Create ripple
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255,255,255,0.4);
                pointer-events: none;
                transform: scale(0);
                animation: ripple-anim 0.6s ease-out forwards;
            `;

            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple-anim {
            to { transform: scale(4); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    /* ===================== ACTIVE NAV LINK HIGHLIGHT ===================== */
    const sections = document.querySelectorAll('section[id]');

    const highlightNav = () => {
        const scrollY = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.querySelectorAll('a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav);

    /* ===================== HERO TEXT SHIMMER ===================== */
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.addEventListener('mouseenter', () => {
            heroTitle.style.transition = 'text-shadow 0.3s ease';
            heroTitle.style.textShadow = '0 0 40px rgba(224, 27, 34, 0.15)';
        });
        heroTitle.addEventListener('mouseleave', () => {
            heroTitle.style.textShadow = 'none';
        });
    }

    /* ===================== THROTTLE UTILITY ===================== */
    // Optimize scroll performance
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                ticking = false;
            });
            ticking = true;
        }
    });
});
