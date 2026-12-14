document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Switcher (Dark / Light persisted in localStorage)
    const htmlEl = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    function updateThemeIcon(theme) {
        if (!themeToggle) return;
        themeToggle.innerHTML = theme === 'dark'
            ? '<i class="fas fa-sun"></i>'
            : '<i class="fas fa-moon"></i>';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const nextTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            htmlEl.setAttribute('data-theme', nextTheme);
            localStorage.setItem('portfolio_theme', nextTheme);
            updateThemeIcon(nextTheme);
            showToast(`Switched to ${nextTheme === 'dark' ? 'Dark' : 'Light'} Mode`);
        });
    }

    // 2. Typed Text Effect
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

        let typeSpeed = isDeleting ? 45 : 88;
        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 1850;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % textArray.length;
            typeSpeed = 380;
        }
        setTimeout(typeEffect, typeSpeed);
    }
    typeEffect();

    // 3. Toast Helper
    const toast = document.getElementById('toast');
    let toastTimer;
    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
    }

    // 4. Navbar, Scroll Progress, Active Links & Back-to-Top
    const navbar = document.querySelector('.navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links li a');

    function closeMobileMenu() {
        if (!hamburger || !navLinks) return;
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    }

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (scrollProgress && docHeight > 0) {
            scrollProgress.style.width = `${(scrollTop / docHeight) * 100}%`;
        }
        if (navbar) navbar.classList.toggle('scrolled', scrollTop > 50);
        if (backToTop) backToTop.classList.toggle('show', scrollTop > 450);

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
            const isOpen = navLinks.classList.toggle('active');
            hamburger.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
        });
        navItems.forEach(link => link.addEventListener('click', closeMobileMenu));
    }

    if (backToTop) {
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // 5. Scroll Reveal & Counters
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
        revealObserver.observe(el);
    });

    const counters = document.querySelectorAll('.counter');
    let countersStarted = false;
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersStarted) {
                countersStarted = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.dataset.count, 10);
                    const increment = target / (1200 / 16);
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
    document.querySelectorAll('.about-stats').forEach(stats => counterObserver.observe(stats));

    // 6. Skill Filters
    const skillFilterBtns = document.querySelectorAll('[data-skill-filter]');
    const skillCards = document.querySelectorAll('#skillsGrid .skill-card');
    skillFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.skillFilter;
            skillFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            skillCards.forEach(card => {
                const match = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('is-hidden', !match);
            });
        });
    });

    // 7. QA Showcase Tabs
    const qaTabBtns = document.querySelectorAll('.qa-tab-btn');
    const qaPanels = document.querySelectorAll('.qa-panel');
    qaTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.tab;
            qaTabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            qaPanels.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) targetPanel.classList.add('active');
        });
    });

    // 8. Interactive Bug Report Explorer
    const bugDatabase = {
        bug1: {
            id: 'BUG-LPU-042',
            title: 'Duplicate transaction entry triggered on rapid double-click during QR payment',
            severity: 'Severity: High',
            sevClass: 'sev-high',
            priority: 'Priority: P1',
            status: 'Verified & Closed',
            module: 'Module: LPU Coin – Wallet Payment',
            env: 'Env: Chrome 124 / Windows 11 & Android',
            tool: 'Tracked in: JIRA',
            steps: [
                'Log in with a valid student account having balance >= 500 coins.',
                'Navigate to <strong>QR Payment</strong> and enter amount <code>100</code>.',
                'Click <strong>Pay Now</strong> twice rapidly before the loader disables the button.'
            ],
            expected: '<strong>Expected:</strong> Button disables immediately on first click; only 1 debit transaction of 100 coins is processed.',
            actual: '<strong>Actual:</strong> Two concurrent <code>POST /api/payment</code> calls fired, deducting 200 coins and creating duplicate ledger entries.'
        },
        bug2: {
            id: 'BUG-DML-019',
            title: 'Horizontal overflow on product gallery cards at 375px viewport in Safari iOS',
            severity: 'Severity: Medium',
            sevClass: 'sev-med',
            priority: 'Priority: P2',
            status: 'Verified & Closed',
            module: 'Module: DM-Lace Surat – Product Catalog',
            env: 'Env: Safari 17 / iOS & Chrome Mobile Emulation',
            tool: 'Tracked in: MantisBT',
            steps: [
                'Open the DM-Lace Surat live website on a <code>375px</code> mobile viewport.',
                'Navigate to the <strong>Product Catalog</strong> and scroll to the multi-image gallery.',
                'Observe card container edges and horizontal scroll behavior.'
            ],
            expected: '<strong>Expected:</strong> Gallery cards fit cleanly inside viewport width with zero horizontal scrolling.',
            actual: '<strong>Actual:</strong> Fixed image container width overflows by 18px, causing horizontal page shift on Safari.'
        },
        bug3: {
            id: 'BUG-NH-008',
            title: 'Faculty double-booking allowed when editing existing timetable slot across adjacent batches',
            severity: 'Severity: High',
            sevClass: 'sev-high',
            priority: 'Priority: P1',
            status: 'Verified & Closed',
            module: 'Module: LPU Neural Hub – Clash Detection',
            env: 'Env: Chrome / Edge / Firefox',
            tool: 'Tracked in: JIRA',
            steps: [
                'Create a schedule assigning Faculty A to Batch B1 at <code>10:00–11:00</code>.',
                'Edit Batch B2 timetable for the same <code>10:00–11:00</code> slot and select Faculty A.',
                'Click <strong>Save Schedule</strong> and check analytics workload.'
            ],
            expected: '<strong>Expected:</strong> Clash-detection validator rejects assignment and highlights faculty conflict.',
            actual: '<strong>Actual:</strong> Edit flow bypassed clash check, inflating faculty workload count on live analytics dashboard.'
        }
    };

    let activeBugKey = 'bug1';
    const bugPills = document.querySelectorAll('.bug-pill');
    function renderBug(key) {
        const b = bugDatabase[key];
        if (!b) return;
        activeBugKey = key;
        document.getElementById('bugId').textContent = b.id;
        document.getElementById('bugTitle').textContent = b.title;
        const sevEl = document.getElementById('bugSeverity');
        sevEl.textContent = b.severity;
        sevEl.className = `qa-badge ${b.sevClass}`;
        document.getElementById('bugPriority').textContent = b.priority;
        document.getElementById('bugStatus').textContent = b.status;
        document.getElementById('bugModule').innerHTML = `<i class="fas fa-layer-group"></i> ${b.module}`;
        document.getElementById('bugEnv').innerHTML = `<i class="fas fa-desktop"></i> ${b.env}`;
        document.getElementById('bugTool').innerHTML = `<i class="fas fa-tools"></i> ${b.tool}`;
        document.getElementById('bugSteps').innerHTML = b.steps.map(s => `<li>${s}</li>`).join('');
        document.getElementById('bugExpected').innerHTML = b.expected;
        document.getElementById('bugActual').innerHTML = b.actual;
    }

    bugPills.forEach(pill => {
        pill.addEventListener('click', () => {
            bugPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            renderBug(pill.dataset.bug);
        });
    });

    const copyBugBtn = document.getElementById('copyBugBtn');
    if (copyBugBtn) {
        copyBugBtn.addEventListener('click', async () => {
            const b = bugDatabase[activeBugKey];
            const plainSteps = b.steps.map((s, i) => `${i + 1}. ${s.replace(/<[^>]+>/g, '')}`).join('\n');
            const md = `### [${b.id}] ${b.title}\n- **${b.severity}** | **${b.priority}** | **Status:** ${b.status}\n- ${b.module}\n- ${b.env}\n\n**Steps to Reproduce:**\n${plainSteps}\n\n- ${b.expected.replace(/<[^>]+>/g, '')}\n- ${b.actual.replace(/<[^>]+>/g, '')}`;
            try {
                await navigator.clipboard.writeText(md);
                showToast(`Copied ${b.id} report as Markdown!`);
            } catch {
                showToast(`Ready: ${b.id}`);
            }
        });
    }

    // 9. Test Case Matrix Filtering
    const tcFilterBtns = document.querySelectorAll('[data-tc-filter]');
    const tcRows = document.querySelectorAll('#tcTableBody tr');
    const tcSummary = document.getElementById('tcSummary');
    tcFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.tcFilter;
            tcFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            let visibleCount = 0;
            tcRows.forEach(row => {
                const match = filter === 'all' || row.dataset.tcType === filter;
                row.classList.toggle('is-hidden', !match);
                if (match) visibleCount++;
            });
            if (tcSummary) {
                tcSummary.textContent = `Showing ${visibleCount} of ${tcRows.length} • 100% Passed`;
            }
        });
    });

    // 10. Interactive Postman API Simulator
    const apiScenarios = {
        valid: {
            method: 'POST',
            url: '/api/v1/wallet/transfer',
            status: '200 OK',
            statusClass: 'ok',
            time: '142 ms',
            req: `{
  "headers": {
    "Authorization": "Bearer eyJhbGciOiJIUzI1NiIs...",
    "Content-Type": "application/json"
  },
  "body": {
    "receiverId": "STU_2026_091",
    "amount": 150,
    "currency": "LPU_COIN"
  }
}`,
            res: `{
  "success": true,
  "message": "Transaction completed",
  "data": {
    "txnId": "TXN_998124",
    "debited": 150,
    "updatedBalance": 850
  }
}`,
            note: 'Assertion Passed: Status is 200, updatedBalance equals previousBalance - 150, and DB ledger row persisted.'
        },
        bad: {
            method: 'POST',
            url: '/api/v1/wallet/transfer',
            status: '400 Bad Request',
            statusClass: 'warn',
            time: '64 ms',
            req: `{
  "headers": {
    "Authorization": "Bearer eyJhbGciOiJIUzI1NiIs...",
    "Content-Type": "application/json"
  },
  "body": {
    "receiverId": "STU_2026_091",
    "amount": -50,
    "currency": "LPU_COIN"
  }
}`,
            res: `{
  "success": false,
  "error": "VALIDATION_ERROR",
  "message": "Transfer amount must be greater than 0"
}`,
            note: 'Assertion Passed: Negative boundary value rejected with 400 status and zero balance mutation.'
        },
        unauth: {
            method: 'POST',
            url: '/api/v1/wallet/transfer',
            status: '401 Unauthorized',
            statusClass: 'err',
            time: '38 ms',
            req: `{
  "headers": {
    "Authorization": "Bearer expired_or_missing_token",
    "Content-Type": "application/json"
  },
  "body": {
    "receiverId": "STU_2026_091",
    "amount": 150
  }
}`,
            res: `{
  "success": false,
  "error": "AUTH_TOKEN_INVALID",
  "message": "Access denied. Please login again."
}`,
            note: 'Assertion Passed: Protected endpoint blocked unauthorized JWT token cleanly with 401 status.'
        }
    };

    let activeApiKey = 'valid';
    const apiCaseBtns = document.querySelectorAll('.api-case-btn');
    const runApiBtn = document.getElementById('runApiBtn');

    function renderApiScenario(key, simulateDelay = false) {
        const s = apiScenarios[key];
        if (!s) return;
        activeApiKey = key;
        document.getElementById('apiMethod').textContent = s.method;
        document.getElementById('apiUrl').textContent = s.url;
        document.getElementById('apiRequestBox').textContent = s.req;

        const respBox = document.getElementById('apiResponseBox');
        const statusBadge = document.getElementById('apiStatusBadge');
        const timeBadge = document.getElementById('apiTimeBadge');
        const noteEl = document.getElementById('apiAssertionNote');

        if (simulateDelay) {
            respBox.textContent = '// Sending request to endpoint...';
            statusBadge.textContent = 'Running...';
            statusBadge.className = 'code-tag info';
            setTimeout(() => {
                statusBadge.textContent = s.status;
                statusBadge.className = `code-tag ${s.statusClass}`;
                timeBadge.textContent = s.time;
                respBox.textContent = s.res;
                noteEl.innerHTML = `<i class="fas fa-check-circle"></i> ${s.note}`;
                showToast(`API Response: ${s.status} (${s.time})`);
            }, 350);
        } else {
            statusBadge.textContent = s.status;
            statusBadge.className = `code-tag ${s.statusClass}`;
            timeBadge.textContent = s.time;
            respBox.textContent = s.res;
            noteEl.innerHTML = `<i class="fas fa-check-circle"></i> ${s.note}`;
        }
    }

    apiCaseBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            apiCaseBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderApiScenario(btn.dataset.api, true);
        });
    });

    if (runApiBtn) {
        runApiBtn.addEventListener('click', () => renderApiScenario(activeApiKey, true));
    }

    // 11. Project Filters & QA Report Modal
    const projectFilterBtns = document.querySelectorAll('[data-project-filter]');
    const projectCards = document.querySelectorAll('.projects-grid .project-card');
    projectFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.projectFilter;
            projectFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            projectCards.forEach(card => {
                const match = filter === 'all' || card.dataset.projectCat === filter;
                card.classList.toggle('is-hidden', !match);
            });
        });
    });

    const projectReports = {
        dmlace: {
            date: 'Feb 2026 • Cross-Browser & Responsive UI QA',
            title: 'DM-Lace Surat – Brand Showcase Website',
            scope: 'End-to-end UI, responsive layout, and deployment validation for a live B2B/brand showcase site.',
            env: 'Chrome, Firefox, Edge, Safari (Desktop & Mobile viewports), Vercel Production Pipeline.',
            points: [
                'Conducted cross-browser and responsive UI testing across Chrome, Firefox, Edge, and Safari for product catalog, image gallery, and multi-page navigation.',
                'Tested deployment pipeline on Vercel, validated live URL accessibility, page load performance, and broken link detection.',
                'Documented UI defects and worked with the development build to verify fixes, maintaining a defect log throughout the release cycle.'
            ],
            tags: ['React.js', 'JavaScript', 'CSS3', 'Git', 'Vercel', 'Cross-Browser QA'],
            live: 'https://dm-lace.vercel.app',
            code: 'https://github.com/rahuljangu01/DM-LACE'
        },
        lpucoin: {
            date: 'Jan 2026 • Functional, Integration & API QA',
            title: 'LPU Coin – Campus Payment System',
            scope: 'Functional, integration, REST API, and sprint regression testing for a dual-currency campus wallet.',
            env: 'Web App (React.js + Node/Express + MongoDB), Postman API Client, JWT Auth.',
            points: [
                'Conducted functional and integration testing of the dual-currency wallet system, verifying transaction processing and real-time balance updates.',
                'Performed API testing using Postman to validate REST endpoints for payment processing, transaction history, and QR-based payment features.',
                'Executed regression testing after each sprint to ensure new features did not break existing wallet and payment functionality.'
            ],
            tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Postman API'],
            live: 'https://lpucoin.vercel.app/login',
            code: 'https://github.com/rahuljangu01/LPU-COIN'
        },
        neuralhub: {
            date: 'Nov 2025 • End-to-End Manual Testing (50+ Cases)',
            title: 'LPU Neural Hub – AI-Powered Timetable Scheduler',
            scope: 'Complete manual testing covering scheduling logic, clash detection, and live analytics accuracy.',
            env: 'React.js, Node.js, Express.js, MongoDB, REST APIs across desktop browsers.',
            points: [
                'Performed end-to-end manual testing of the timetable scheduling system; designed 50+ test cases covering slot allocation, constraint validation, and clash detection scenarios.',
                'Tested the live analytics dashboard for accuracy of room utilization, faculty workload, and batch schedule data.',
                'Reported, tracked, and verified bug fixes using structured defect reports covering functional, performance, and UI issues across the platform.'
            ],
            tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', '50+ Test Cases'],
            live: 'https://lpu-neural-hub-s663.vercel.app/',
            code: 'https://github.com/rahuljangu01/LPU-Neural-HUB'
        }
    };

    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.inspect-project-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const p = projectReports[btn.dataset.projectId];
            if (!p) return;
            document.getElementById('modalProjectDate').textContent = p.date;
            document.getElementById('modalProjectTitle').textContent = p.title;
            document.getElementById('modalProjectScope').textContent = p.scope;
            document.getElementById('modalProjectEnv').textContent = p.env;
            document.getElementById('modalProjectPoints').innerHTML = p.points.map(pt => `<li>${pt}</li>`).join('');
            document.getElementById('modalProjectTags').innerHTML = p.tags.map(t => `<span>${t}</span>`).join('');
            document.getElementById('modalLiveLink').href = p.live;
            document.getElementById('modalCodeLink').href = p.code;
            openModal('projectModal');
        });
    });

    // Quick Resume Modal
    document.querySelectorAll('#resumeModalBtn, .open-resume-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => openModal('resumeModal'));
    });

    const printResumeBtn = document.getElementById('printResumeBtn');
    if (printResumeBtn) {
        printResumeBtn.addEventListener('click', () => window.print());
    }

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) closeModal(backdrop.id);
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileMenu();
            document.querySelectorAll('.modal-backdrop.open').forEach(m => closeModal(m.id));
        }
    });

    // 12. Copy Email Buttons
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

    // 13. Contact Form Validation & Mailto
    const contactForm = document.querySelector('.premium-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name')?.value.trim() || '';
            const email = document.getElementById('email')?.value.trim() || '';
            const subject = document.getElementById('subject')?.value.trim() || 'QA Portfolio Inquiry';
            const message = document.getElementById('message')?.value.trim() || '';

            const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
            if (!name || !emailValid || !subject || !message) {
                showToast('Please fill all fields with a valid email address.');
                return;
            }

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
                }, 2400);
            }, 500);
        });
    }

    // 14. Smooth Custom Cursor (Desktop only)
    const cursor = document.querySelector('.custom-cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    if (cursor && cursorFollower && window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            cursorFollower.style.left = `${e.clientX}px`;
            cursorFollower.style.top = `${e.clientY}px`;
        });
    }

    // 15. Subtle 3D Tilt on Desktop Cards
    if (window.innerWidth > 768) {
        document.querySelectorAll('.project-card, .skill-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const rotateX = ((e.clientY - rect.top) - rect.height / 2) / 24;
                const rotateY = (rect.width / 2 - (e.clientX - rect.left)) / 24;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-7px)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }
});
