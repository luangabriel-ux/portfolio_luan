// Registrar plugins GSAP
gsap.registerPlugin(ScrollTrigger);

// Cursor personalizado
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    }, 100);
});

// Efeitos de hover no cursor
document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(1.5)';
        cursorFollower.style.transform = 'scale(1.5)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursorFollower.style.transform = 'scale(1)';
    });
});

// Menu mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Animações GSAP
// Hero animations
gsap.timeline()
    .from('.hero-title .line', {
        duration: 1,
        y: 100,
        opacity: 0,
        stagger: 0.2,
        ease: "power3.out"
    })
    .from('.hero-subtitle', {
        duration: 0.8,
        y: 50,
        opacity: 0,
        ease: "power3.out"
    }, "-=0.5")
    .from('.hero-description', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: "power3.out"
    }, "-=0.3")
    .from('.hero-buttons', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: "power3.out"
    }, "-=0.3")
    .from('.floating-shapes .shape', {
        duration: 1,
        scale: 0,
        opacity: 0,
        stagger: 0.2,
        ease: "back.out(1.7)"
    }, "-=0.5");

// Scroll animations
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
        },
        duration: 1,
        y: 50,
        opacity: 0,
        ease: "power3.out"
    });
});

// Skill cards animation
gsap.from('.skill-card', {
    scrollTrigger: {
        trigger: '.skills-grid',
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
    },
    duration: 0.8,
    y: 50,
    opacity: 0,
    stagger: 0.2,
    ease: "power3.out"
});

// Project cards animation
gsap.from('.project-card', {
    scrollTrigger: {
        trigger: '.projects-grid',
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
    },
    duration: 0.8,
    y: 50,
    opacity: 0,
    stagger: 0.2,
    ease: "power3.out"
});

// Code block animation
gsap.from('.code-line', {
    scrollTrigger: {
        trigger: '.code-block',
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
    },
    duration: 0.5,
    x: -50,
    opacity: 0,
    stagger: 0.1,
    ease: "power3.out"
});

// Stats counter animation
gsap.utils.toArray('.stat-number').forEach(stat => {
    const finalValue = stat.textContent;
    const numericValue = parseInt(finalValue);
    
    gsap.from(stat, {
        scrollTrigger: {
            trigger: stat,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
        },
        duration: 2,
        textContent: 0,
        snap: { textContent: 1 },
        ease: "power3.out",
        onUpdate: function() {
            if (finalValue.includes('%')) {
                stat.textContent = Math.ceil(this.targets()[0].textContent) + '%';
            } else if (finalValue.includes('+')) {
                stat.textContent = Math.ceil(this.targets()[0].textContent) + '+';
            } else {
                stat.textContent = Math.ceil(this.targets()[0].textContent);
            }
        }
    });
});

// Parallax effect for shapes
gsap.utils.toArray('.shape').forEach(shape => {
    gsap.to(shape, {
        scrollTrigger: {
            trigger: shape,
            start: "top bottom",
            end: "bottom top",
            scrub: true
        },
        y: -100,
        ease: "none"
    });
});

// Navbar background on scroll
gsap.to('.navbar', {
    scrollTrigger: {
        trigger: 'body',
        start: "100px top",
        end: "bottom bottom",
        toggleClass: {targets: '.navbar', className: 'scrolled'},
        toggleActions: "play none none reverse"
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                duration: 1,
                scrollTo: {
                    y: target,
                    offsetY: 70
                },
                ease: "power3.inOut"
            });
        }
    });
});

// Form submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Animação de sucesso
    gsap.to(this, {
        duration: 0.3,
        scale: 0.95,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
        onComplete: () => {
            alert('Mensagem enviada com sucesso!');
            this.reset();
        }
    });
});

// Intersection Observer para animações adicionais
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.skill-card, .project-card, .contact-item').forEach(el => {
    observer.observe(el);
});

// Adicionar classe CSS para animações
const style = document.createElement('style');
style.textContent = `
    .navbar.scrolled {
        background: rgba(255, 255, 255, 0.98) !important;
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
    }
    
    .skill-card.animate,
    .project-card.animate,
    .contact-item.animate {
        animation: fadeInUp 0.8s ease-out forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);