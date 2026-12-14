document.addEventListener('DOMContentLoaded', () => {
    // 1. Typed Text Effect
    const typedText = document.querySelector('.typed-text');
    const textArray = [
        'Manual Software Testing.',
        'Test Case Design & QA.',
        'API & Regression Testing.',
        'Quality Assurance.'
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        if (!typedText) return;
        const currentText = textArray[textIndex];

        if (isDeleting) {
            typedText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 45 : 90;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 1900;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % textArray.length;
            typeSpeed = 400;
        }

        setTimeout(typeEffect, typeSpeed);
    }
    typeEffect();

    // 2. Toast Helper
    const toast = document.getElementById('toast');
    let toastTimer;
    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2800);
    }

    // 3. Navbar, Scroll Progress, Active Links & Back-to-Top
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links li a');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (scrollProgress && docHeight > 0) {
            scrollProgress.style.width = `${(scrollTop / docHeight) * 100}%`;
        }

        if (navbar) {
            navbar.classList.toggle('scrolled', scrollTop > 50);
        }

        if (backToTop) {
            backToTop.classList.toggle('show', scrollTop > 450);
        }

        let current = 'home';
        sections.forEach(section => {
            if (scrollTop >= section.offsetTop - 220) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    });

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        navItems.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 4. Scroll Reveal Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
        observer.observe(el);
    });

    // 5. Counters Animation
    const counters = document.querySelectorAll('.counter');
    let countersStarted = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersStarted) {
                countersStarted = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.dataset.count, 10);
                    const duration = 1400;
                    const increment = target / (duration / 16);
                    let current = 0;

                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.floor(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    };
                    updateCounter();
                });
            }
        });
    }, { threshold: 0.4 });

    document.querySelectorAll('.about-stats').forEach(stats => {
        counterObserver.observe(stats);
    });

    // 6. QA Showcase Tabs
    const qaTabBtns = document.querySelectorAll('.qa-tab-btn');
    const qaPanels = document.querySelectorAll('.qa-panel');

    qaTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.tab;
            qaTabBtns.forEach(b => b.classList.remove('active'));
            qaPanels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) targetPanel.classList.add('active');
        });
    });

    // 7. Copy Email Buttons
    document.querySelectorAll('.copy-email-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const email = btn.dataset.email || 'rahuljangu621@gmail.com';
            try {
                await navigator.clipboard.writeText(email);
                showToast(`Copied ${email} to clipboard!`);
            } catch {
                showToast(`Email: ${email}`);
            }
        });
    });

    // 8. Contact Form (Mailto + Visual Feedback)
    const contactForm = document.querySelector('.premium-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name')?.value.trim() || '';
            const email = document.getElementById('email')?.value.trim() || '';
            const subject = document.getElementById('subject')?.value.trim() || 'QA Portfolio Inquiry';
            const message = document.getElementById('message')?.value.trim() || '';
            const btn = contactForm.querySelector('.submit-btn');
            const originalHTML = btn.innerHTML;

            btn.innerHTML = '<span>Opening Mail Client...</span> <i class="fas fa-spinner fa-spin"></i>';
            btn.disabled = true;

            const mailBody = `Hi Rahul,%0D%0A%0D%0AName: ${encodeURIComponent(name)}%0D%0AEmail: ${encodeURIComponent(email)}%0D%0A%0D%0A${encodeURIComponent(message)}`;
            window.location.href = `mailto:rahuljangu621@gmail.com?subject=${encodeURIComponent(subject)}&body=${mailBody}`;

            setTimeout(() => {
                btn.innerHTML = '<span>Message Ready</span> <i class="fas fa-check"></i>';
                btn.style.background = '#00e676';
                btn.style.color = '#000';
                showToast('Mail client opened with your message!');
                contactForm.reset();

                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.style.background = '';
                    btn.style.color = '';
                    btn.disabled = false;
                }, 2500);
            }, 600);
        });
    }

    // 9. Smooth Custom Cursor (Desktop only)
    const cursor = document.querySelector('.custom-cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    if (cursor && cursorFollower && window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            cursorFollower.style.left = `${e.clientX}px`;
            cursorFollower.style.top = `${e.clientY}px`;
        });

        document.querySelectorAll('a, button, .project-card, .skill-card, .timeline-content, .company-spotlight').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.6)';
                cursorFollower.style.borderColor = 'var(--primary-color)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorFollower.style.borderColor = 'var(--secondary-color)';
            });
        });
    }

    // 10. Subtle 3D Tilt on Desktop Cards
    if (window.innerWidth > 768) {
        document.querySelectorAll('.project-card, .skill-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateX = (y - rect.height / 2) / 22;
                const rotateY = (rect.width / 2 - x) / 22;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }
});
