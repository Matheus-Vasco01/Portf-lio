/* ==========================================================================
   PORTFÓLIO MATHEUS VASCONCELOS - INTERACTIVE JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------------------------
       1. TYPEWRITER ANIMATION
       ---------------------------------------------------------------------- */
    const typewriterElement = document.getElementById('typewriter-text');
    const roles = [
        "Desenvolvedor & TI Júnior",
        "Especialista em Redes & NOC (The Dude)",
        "Tecnólogo em ADS | Futuro Eng. de Software & Adm",
        "Dev Flutter & Dart (Projeto NuMed)",
        "Dev Python, AI & SQL Server"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 70;
    const deletingSpeed = 40;
    const pauseDelay = 2000;

    function typeEffect() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let nextSpeed = isDeleting ? deletingSpeed : typingSpeed;

        if (!isDeleting && charIndex === currentRole.length) {
            nextSpeed = pauseDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            nextSpeed = 500;
        }

        setTimeout(typeEffect, nextSpeed);
    }

    if (typewriterElement) {
        typeEffect();
    }

    /* ----------------------------------------------------------------------
       2. HEADER SCROLL & MOBILE MENU TOGGLE
       ---------------------------------------------------------------------- */
    const header = document.querySelector('.header');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ----------------------------------------------------------------------
       3. SKILLS CATEGORY FILTERING
       ---------------------------------------------------------------------- */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || filter === category) {
                    card.style.display = 'flex';
                    card.style.animation = 'fadeIn 0.4s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* ----------------------------------------------------------------------
       4. COPY EMAIL TO CLIPBOARD WITH TOAST
       ---------------------------------------------------------------------- */
    const btnCopyEmail = document.getElementById('btn-copy-email');
    const emailValue = document.getElementById('email-value');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    function showToast(msg) {
        if (toast && toastMessage) {
            toastMessage.textContent = msg;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
    }

    if (btnCopyEmail && emailValue) {
        btnCopyEmail.addEventListener('click', () => {
            const emailText = emailValue.textContent.trim();
            navigator.clipboard.writeText(emailText).then(() => {
                showToast("E-mail copiado para a área de transferência!");
            }).catch(err => {
                showToast("E-mail: matheussvasconcelosss@gmail.com");
            });
        });
    }

    /* ----------------------------------------------------------------------
       5. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
       ---------------------------------------------------------------------- */
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const animateOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatableElements = document.querySelectorAll('.glass-card, .timeline-item, .section-header');
    animatableElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(25px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        animateOnScroll.observe(el);
    });

    // Custom CSS injection for scroll reveal target
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        .in-view {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
    `;
    document.head.appendChild(styleSheet);
});
