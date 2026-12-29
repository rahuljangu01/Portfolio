/* =========================================================
   AI-FX 3D ENGINE — Rahul.QA Spatial UI & Neural Sphere
   60fps Projected 3D Wireframe Globe + Parallax Starfield
   + Unified 3D Card Tilt & Glare + AI QA Assistant Widget
   ========================================================= */
(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 768;

    document.addEventListener('DOMContentLoaded', () => {
        initGlassBackdropOrbs();
        init3DCanvas();
        initHero3DStage();
        init3DCards();
        initMagneticButtons();
        initStaggeredReveals();
        initStlcScanner();
        initTextScramble();
        initAiAssistantWidget();
    });

    /* ---------------------------------------------------------
       0. Subtle Studio Ambient Glows (Minimal IDE Glass Backdrop)
       --------------------------------------------------------- */
    function initGlassBackdropOrbs() {
        if (document.getElementById('glassBackdrop')) return;
        const backdrop = document.createElement('div');
        backdrop.id = 'glassBackdrop';
        backdrop.className = 'glass-backdrop';
        backdrop.setAttribute('aria-hidden', 'true');
        backdrop.innerHTML = `
            <span class="glass-orb orb-1"></span>
            <span class="glass-orb orb-2"></span>
        `;
        document.body.prepend(backdrop);
    }

    /* ---------------------------------------------------------
       1. True 3D Projected Neural Sphere + Depth Starfield Canvas
       --------------------------------------------------------- */
    function init3DCanvas() {
        if (prefersReducedMotion) return;

        const canvas = document.createElement('canvas');
        canvas.id = 'aiNeuralCanvas';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.prepend(canvas);

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        let mouse = { x: 0, y: 0, tx: 0, ty: 0 };
        let stars = [];
        let spherePts = [];
        let sphereEdges = [];
        let animId = null;
        let isHidden = false;
        let angleY = 0;
        let angleX = 0.25;

        const getPalette = () => {
            const light = document.documentElement.getAttribute('data-theme') === 'light';
            return light
                ? {
                    primary: [180, 83, 9],      // Rich Amber Bronze
                    secondary: [5, 150, 105],   // Emerald
                    accent: [82, 82, 91],       // Graphite Slate
                    starAlpha: 0.24,
                    edgeAlpha: 0.12,
                    dotAlpha: 0.42
                }
                : {
                    primary: [245, 158, 11],    // Warm Amber Gold
                    secondary: [16, 185, 129],  // Bio Emerald
                    accent: [228, 228, 231],    // Titanium Silver
                    starAlpha: 0.34,
                    edgeAlpha: 0.14,
                    dotAlpha: 0.62
                };
        };

        let palette = getPalette();

        // Build Fibonacci sphere for balanced 3D geodesic lattice
        const buildSphere = (count) => {
            spherePts = [];
            sphereEdges = [];
            const golden = Math.PI * (3 - Math.sqrt(5));
            for (let i = 0; i < count; i++) {
                const y = 1 - (i / (count - 1)) * 2;
                const radiusAtY = Math.sqrt(1 - y * y);
                const theta = golden * i;
                spherePts.push({
                    x: Math.cos(theta) * radiusAtY,
                    y,
                    z: Math.sin(theta) * radiusAtY,
                    alt: i % 4 === 0,
                    emerald: i % 11 === 0
                });
            }
            // Connect nearby 3D points on sphere surface
            for (let i = 0; i < spherePts.length; i++) {
                for (let j = i + 1; j < spherePts.length; j++) {
                    const dx = spherePts[i].x - spherePts[j].x;
                    const dy = spherePts[i].y - spherePts[j].y;
                    const dz = spherePts[i].z - spherePts[j].z;
                    const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
                    if (d < 0.62) sphereEdges.push([i, j]);
                }
            }
        };

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const starCount = width < 640 ? 45 : width < 1024 ? 75 : 110;
            stars = Array.from({ length: starCount }, (_, i) => ({
                x: (Math.random() - 0.5) * width * 1.4,
                y: (Math.random() - 0.5) * height * 1.4,
                z: Math.random() * 900 + 100,
                speed: 0.28 + Math.random() * 0.45,
                r: 0.8 + Math.random() * 1.7,
                alt: i % 3 === 0
            }));

            buildSphere(width < 640 ? 42 : 76);
        };

        const project = (x, y, z, cx, cy, fov) => {
            const scale = fov / (fov + z);
            return { x: cx + x * scale, y: cy + y * scale, scale };
        };

        const step = (time) => {
            if (isHidden) return;
            ctx.clearRect(0, 0, width, height);

            // Smooth mouse camera easing
            mouse.x += (mouse.tx - mouse.x) * 0.05;
            mouse.y += (mouse.ty - mouse.y) * 0.05;

            const scrollFactor = Math.min(window.scrollY / 900, 1.5);
            const fov = 720;

            // --- Layer 1: 3D Depth Starfield Particles ---
            const sCx = width * 0.5 + mouse.x * 40;
            const sCy = height * 0.5 + mouse.y * 30;
            for (let i = 0; i < stars.length; i++) {
                const s = stars[i];
                s.z -= s.speed;
                if (s.z < 60) {
                    s.z = 980;
                    s.x = (Math.random() - 0.5) * width * 1.4;
                    s.y = (Math.random() - 0.5) * height * 1.4;
                }
                const p = project(s.x, s.y, s.z, sCx, sCy, fov);
                if (p.x < -10 || p.x > width + 10 || p.y < -10 || p.y > height + 10) continue;
                const depthAlpha = Math.max(0.05, (1 - s.z / 1000) * palette.starAlpha);
                const col = s.alt ? palette.secondary : palette.primary;
                ctx.beginPath();
                ctx.fillStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${depthAlpha.toFixed(3)})`;
                ctx.arc(p.x, p.y, Math.max(0.6, s.r * p.scale * 1.1), 0, Math.PI * 2);
                ctx.fill();
            }

            // --- Layer 2: Rotating 3D Geodesic Neural Sphere ---
            const hasHero = !!document.querySelector('.hero');
            const gCx = hasHero ? (width < 768 ? width * 0.5 : width * 0.72) : width * 0.85;
            const gCy = (hasHero ? height * 0.46 : height * 0.28) - scrollFactor * 140;
            const radius = width < 640 ? Math.min(width * 0.42, 170) : Math.min(width * 0.26, 310);

            angleY += 0.0028;
            const ry = angleY + mouse.x * 0.55;
            const rx = angleX + mouse.y * 0.35 + scrollFactor * 0.3;
            const cosY = Math.cos(ry), sinY = Math.sin(ry);
            const cosX = Math.cos(rx), sinX = Math.sin(rx);

            const projected = spherePts.map(pt => {
                // Rotate around Y
                const x1 = pt.x * cosY - pt.z * sinY;
                const z1 = pt.x * sinY + pt.z * cosY;
                // Rotate around X
                const y2 = pt.y * cosX - z1 * sinX;
                const z2 = pt.y * sinX + z1 * cosX;

                const px = x1 * radius;
                const py = y2 * radius;
                const pz = z2 * radius + 220;
                const p = project(px, py, pz, gCx, gCy, 640);
                return { ...p, z: z2, alt: pt.alt, emerald: pt.emerald };
            });

            // Fade sphere slightly when scrolled deep
            const sphereFade = Math.max(0.28, 1 - scrollFactor * 0.45);

            // Edges
            for (let i = 0; i < sphereEdges.length; i++) {
                const [ai, bi] = sphereEdges[i];
                const a = projected[ai];
                const b = projected[bi];
                const depth = (a.z + b.z) * 0.5;
                const alpha = Math.max(0.03, ((depth + 1.15) / 2.15) * palette.edgeAlpha) * sphereFade;
                const col = (a.alt || b.alt) ? palette.secondary : palette.primary;
                ctx.beginPath();
                ctx.strokeStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${alpha.toFixed(3)})`;
                ctx.lineWidth = Math.max(0.5, (depth + 1.2) * 0.52);
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
            }

            // Vertices
            for (let i = 0; i < projected.length; i++) {
                const p = projected[i];
                const depthNorm = (p.z + 1) / 2;
                const alpha = Math.max(0.12, depthNorm * palette.dotAlpha) * sphereFade;
                const pulse = p.emerald ? 1 + Math.sin(time * 0.004 + i) * 0.35 : 1;
                const col = p.emerald ? palette.accent : p.alt ? palette.secondary : palette.primary;
                ctx.beginPath();
                ctx.fillStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${alpha.toFixed(3)})`;
                ctx.arc(p.x, p.y, Math.max(1.1, (1.3 + depthNorm * 2.2) * pulse), 0, Math.PI * 2);
                ctx.fill();
            }

            animId = requestAnimationFrame(step);
        };

        const themeObserver = new MutationObserver(() => {
            palette = getPalette();
        });
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

        window.addEventListener('resize', resize, { passive: true });
        if (!isTouch) {
            window.addEventListener('mousemove', (e) => {
                mouse.tx = (e.clientX / width - 0.5) * 2;
                mouse.ty = (e.clientY / height - 0.5) * 2;
            }, { passive: true });
        }

        document.addEventListener('visibilitychange', () => {
            isHidden = document.hidden;
            if (!isHidden) animId = requestAnimationFrame(step);
            else if (animId) cancelAnimationFrame(animId);
        });

        resize();
        animId = requestAnimationFrame(step);
    }

    /* ---------------------------------------------------------
       2. Hero 3D Orbital Stage & Holographic Floor
       --------------------------------------------------------- */
    function initHero3DStage() {
        const hero = document.querySelector('.hero');
        if (hero && !hero.querySelector('.hero-3d-floor')) {
            const floor = document.createElement('div');
            floor.className = 'hero-3d-floor';
            floor.setAttribute('aria-hidden', 'true');
            hero.prepend(floor);
        }

        const profileContainer = document.querySelector('.profile-container');
        if (profileContainer && !profileContainer.querySelector('.orbit-3d-a')) {
            const orbitA = document.createElement('div');
            orbitA.className = 'orbit-3d orbit-3d-a';
            orbitA.setAttribute('aria-hidden', 'true');

            const orbitB = document.createElement('div');
            orbitB.className = 'orbit-3d orbit-3d-b';
            orbitB.setAttribute('aria-hidden', 'true');

            const backplate = document.createElement('div');
            backplate.className = 'profile-3d-backplate';
            backplate.setAttribute('aria-hidden', 'true');

            profileContainer.prepend(backplate);
            profileContainer.appendChild(orbitA);
            profileContainer.appendChild(orbitB);
        }

        if (!isTouch && !prefersReducedMotion && hero && profileContainer) {
            const badges = document.querySelectorAll('.floating-qa-card');
            hero.addEventListener('mousemove', (e) => {
                const rect = hero.getBoundingClientRect();
                const nx = (e.clientX - rect.width / 2) / (rect.width / 2);
                const ny = (e.clientY - rect.height / 2) / (rect.height / 2);
                profileContainer.style.transform = `perspective(1200px) rotateY(${nx * 14}deg) rotateX(${-ny * 12}deg)`;
                badges.forEach((b, i) => {
                    const depth = 42 + i * 16;
                    b.style.transform = `translate3d(${nx * (i + 1) * 7}px, ${ny * (i + 1) * 6}px, ${depth}px)`;
                });
            }, { passive: true });

            hero.addEventListener('mouseleave', () => {
                profileContainer.style.transform = '';
                badges.forEach(b => { b.style.transform = ''; });
            });
        }
    }

    /* ---------------------------------------------------------
       3. Unified 3D Perspective Tilt + Specular Glare + Spotlight
       --------------------------------------------------------- */
    function init3DCards() {
        const tiltSelectors = [
            '.project-card',
            '.skill-card',
            '.credential-box',
            '.stat-item',
            '.telemetry-item',
            '.qa-kpi',
            '.defect-card',
            '.timeline-content',
            '.contact-item'
        ];
        const spotSelectors = [
            ...tiltSelectors,
            '.company-spotlight',
            '.artifact-card',
            '.stlc-strip',
            '.qa-suite-banner',
            '.form-container'
        ];

        const tiltSet = new Set(document.querySelectorAll(tiltSelectors.join(',')));
        const cards = document.querySelectorAll(spotSelectors.join(','));

        cards.forEach(card => {
            card.classList.add('ai-spotlight');
            const isTilt = tiltSet.has(card);
            if (isTilt) card.classList.add('card-3d');

            if (isTouch || prefersReducedMotion) return;

            const maxDeg = card.matches('.project-card, .defect-card') ? 6.5 : 8.5;

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--spot-x', `${x}px`);
                card.style.setProperty('--spot-y', `${y}px`);

                if (isTilt) {
                    const px = (x / rect.width) - 0.5;
                    const py = (y / rect.height) - 0.5;
                    const rotY = (px * maxDeg * 2).toFixed(2);
                    const rotX = (-py * maxDeg * 2).toFixed(2);
                    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(10px) translateY(-4px)`;
                }
            }, { passive: true });

            card.addEventListener('mouseleave', () => {
                if (isTilt) {
                    card.style.transform = '';
                }
            });
        });
    }

    /* ---------------------------------------------------------
       4. Magnetic Buttons + Morphing AI Cursor
       --------------------------------------------------------- */
    function initMagneticButtons() {
        if (isTouch || prefersReducedMotion) return;

        const cursor = document.querySelector('.custom-cursor');
        const follower = document.querySelector('.cursor-follower');
        const interactives = document.querySelectorAll(
            'a, button, .filter-btn, .qa-tab-btn, .bug-pill, .api-case-btn, .quick-pill, .ai-chip'
        );

        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                if (cursor) cursor.classList.add('cursor-active');
                if (follower) follower.classList.add('cursor-active');
            });
            el.addEventListener('mouseleave', () => {
                if (cursor) cursor.classList.remove('cursor-active');
                if (follower) follower.classList.remove('cursor-active');
            });
        });

        document.querySelectorAll('.btn, .back-to-top, .ai-fab').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
                const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
                btn.style.transform = `translate(${dx}px, ${dy}px) translateY(-2px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    /* ---------------------------------------------------------
       5. Snappy 3D Staggered Scroll Reveals
       --------------------------------------------------------- */
    function initStaggeredReveals() {
        const targets = document.querySelectorAll(
            '.skill-card, .project-card, .credential-item, .telemetry-item, .stat-item, .qa-kpi, .defect-card'
        );

        targets.forEach(el => {
            if (!el.classList.contains('ai-reveal')) {
                el.classList.add('ai-reveal');
                const parent = el.parentElement;
                const sibIdx = parent ? Math.max(0, Array.from(parent.children).indexOf(el)) : 0;
                el.style.transitionDelay = `${Math.min(sibIdx * 0.055, 0.35)}s`;
            }
        });

        if (prefersReducedMotion) {
            document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .ai-reveal').forEach(el => {
                el.classList.add('visible');
            });
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.04, rootMargin: '0px 0px -15px 0px' });

        document.querySelectorAll('.ai-reveal, .fade-in, .slide-in-left, .slide-in-right').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.95) {
                el.classList.add('visible');
            } else {
                observer.observe(el);
            }
        });

        let scrollCheckTimer;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollCheckTimer);
            scrollCheckTimer = setTimeout(() => {
                document.querySelectorAll('.fade-in:not(.visible), .slide-in-left:not(.visible), .slide-in-right:not(.visible), .ai-reveal:not(.visible)').forEach(el => {
                    const rect = el.getBoundingClientRect();
                    if (rect.top < window.innerHeight + 80) el.classList.add('visible');
                });
            }, 120);
        }, { passive: true });
    }

    /* ---------------------------------------------------------
       6. STLC Pipeline Live AI Pulse
       --------------------------------------------------------- */
    function initStlcScanner() {
        const steps = document.querySelectorAll('.stlc-step');
        if (!steps.length || prefersReducedMotion) return;

        let activeIdx = 0;
        const tick = () => {
            steps.forEach((s, i) => s.classList.toggle('stlc-active', i === activeIdx));
            activeIdx = (activeIdx + 1) % steps.length;
        };
        tick();
        setInterval(tick, 1400);
    }

    /* ---------------------------------------------------------
       7. Subtle AI Decode Hover on Mono Badges
       --------------------------------------------------------- */
    function initTextScramble() {
        if (isTouch || prefersReducedMotion) return;
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$*';
        document.querySelectorAll('.nav-qa-pill').forEach(el => {
            const original = el.textContent.trim();
            if (!original || el.querySelector('i')) return;

            el.addEventListener('mouseenter', () => {
                let iter = 0;
                const interval = setInterval(() => {
                    el.textContent = original
                        .split('')
                        .map((ch, idx) => {
                            if (ch === ' ') return ' ';
                            if (idx < iter) return original[idx];
                            return chars[Math.floor(Math.random() * chars.length)];
                        })
                        .join('');
                    iter += 0.65;
                    if (iter >= original.length) {
                        el.textContent = original;
                        clearInterval(interval);
                    }
                }, 28);
            });
        });
    }

    /* ---------------------------------------------------------
       8. Floating Interactive AI QA Assistant Widget
       --------------------------------------------------------- */
    function initAiAssistantWidget() {
        const knowledge = [
            {
                key: 'about',
                label: 'Who is Rahul?',
                reply: 'Rahul Jangu is a Software Tester @ OptigoApps (by Orail), Surat. He is an MCA graduate (LPU, 2026) focused on Manual Testing, Postman API Testing, defect reporting, and transitioning toward Automation QA.'
            },
            {
                key: 'skills',
                label: 'QA Skills & Tools',
                reply: 'Core stack: Manual Testing, Test Case Design, Regression, UAT, Functional/UI/Integration & Cross-Browser QA. Tools: JIRA, Postman (API Testing), MantisBT, MySQL, MongoDB, Git/GitHub, HTML/CSS/JS & React.'
            },
            {
                key: 'experience',
                label: 'Experience',
                reply: 'Currently working as a Software Tester at OptigoApps (by Orail) since 1 July 2026 — testing cloud-based ERP, CRM, B2B/B2C web portals, and mobile apps for the diamond & jewellery industry.'
            },
            {
                key: 'projects',
                label: 'Tested Projects',
                reply: '3 featured live projects: (1) DM-Lace Surat — Cross-Browser & UI QA, (2) LPU Coin — Wallet & Postman API QA, (3) LPU Neural Hub — End-to-End Manual QA with 50+ test cases.'
            },
            {
                key: 'suites',
                label: 'Test Suites',
                reply: 'Open the dedicated Test Suites page to inspect 24 compiled test cases, 9 live defect reports, filter by project/type/status, and export everything to CSV!'
            },
            {
                key: 'contact',
                label: 'Contact Info',
                reply: 'Email: rahuljangu621@gmail.com | Phone: +91-7357106210 | LinkedIn: linkedin.com/in/rahuljangu | GitHub: github.com/rahuljangu01'
            }
        ];

        const fab = document.createElement('button');
        fab.type = 'button';
        fab.className = 'ai-fab';
        fab.id = 'aiFab';
        fab.setAttribute('aria-label', 'Open AI QA Assistant');
        fab.innerHTML = `<span class="ai-fab-ring"></span><i class="fas fa-robot"></i><span class="ai-fab-label">AI QA</span>`;

        const panel = document.createElement('aside');
        panel.className = 'ai-panel';
        panel.id = 'aiPanel';
        panel.setAttribute('aria-hidden', 'true');
        panel.innerHTML = `
            <div class="ai-panel-head">
                <div class="ai-panel-title">
                    <span class="ai-avatar"><i class="fas fa-robot"></i></span>
                    <div>
                        <strong>Rahul.QA AI Assistant</strong>
                        <span><em class="live-dot"></em> Online • Spatial Portfolio Guide</span>
                    </div>
                </div>
                <button type="button" class="ai-close-btn" id="aiCloseBtn" aria-label="Close AI Assistant"><i class="fas fa-times"></i></button>
            </div>
            <div class="ai-messages" id="aiMessages">
                <div class="ai-msg bot">Hi! Main Rahul ka AI QA guide hoon. Quick topic click karo ya koi keyword type karo (jaise <code>skills</code>, <code>automation</code>, <code>contact</code>).</div>
            </div>
            <div class="ai-chips">
                ${knowledge.map(item => `<button type="button" class="ai-chip" data-ai-key="${item.key}">${item.label}</button>`).join('')}
            </div>
            <form class="ai-input-row" id="aiForm">
                <input type="text" id="aiInput" placeholder="Ask about skills, projects, OptigoApps..." autocomplete="off">
                <button type="submit" aria-label="Send message"><i class="fas fa-paper-plane"></i></button>
            </form>
        `;

        document.body.appendChild(fab);
        document.body.appendChild(panel);

        const messages = panel.querySelector('#aiMessages');
        const closeBtn = panel.querySelector('#aiCloseBtn');
        const form = panel.querySelector('#aiForm');
        const input = panel.querySelector('#aiInput');

        const togglePanel = (open) => {
            const shouldOpen = open !== undefined ? open : !panel.classList.contains('open');
            panel.classList.toggle('open', shouldOpen);
            panel.setAttribute('aria-hidden', String(!shouldOpen));
            fab.classList.toggle('active', shouldOpen);
            if (shouldOpen) setTimeout(() => input.focus(), 200);
        };

        fab.addEventListener('click', () => togglePanel());
        closeBtn.addEventListener('click', () => togglePanel(false));

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && panel.classList.contains('open')) togglePanel(false);
        });

        const appendMsg = (text, who, typewriter = false) => {
            const div = document.createElement('div');
            div.className = `ai-msg ${who}`;
            messages.appendChild(div);
            if (!typewriter || prefersReducedMotion) {
                div.textContent = text;
                messages.scrollTop = messages.scrollHeight;
                return;
            }
            let idx = 0;
            div.classList.add('typing');
            const timer = setInterval(() => {
                idx += 2;
                div.textContent = text.slice(0, idx);
                messages.scrollTop = messages.scrollHeight;
                if (idx >= text.length) {
                    clearInterval(timer);
                    div.classList.remove('typing');
                }
            }, 18);
        };

        const resolveReply = (query) => {
            const q = query.toLowerCase();
            if (q.includes('skill') || q.includes('tool') || q.includes('postman') || q.includes('jira') || q.includes('sql')) {
                return knowledge[1].reply;
            }
            if (q.includes('exp') || q.includes('optigo') || q.includes('orail') || q.includes('job') || q.includes('company')) {
                return knowledge[2].reply;
            }
            if (q.includes('proj') || q.includes('lpu') || q.includes('dm') || q.includes('lace') || q.includes('neural')) {
                return knowledge[3].reply;
            }
            if (q.includes('test') || q.includes('suite') || q.includes('bug') || q.includes('csv') || q.includes('defect')) {
                return knowledge[4].reply;
            }
            if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('linkedin') || q.includes('github')) {
                return knowledge[5].reply;
            }
            if (q.includes('auto') || q.includes('playwright') || q.includes('selenium')) {
                return 'Rahul is building toward Automation Test Engineering — combining strong Manual QA & Postman API skills with UI/API test automation, Page Object Model, and CI/CD pipelines.';
            }
            if (q.includes('who') || q.includes('about') || q.includes('rahul') || q.includes('mca') || q.includes('hi') || q.includes('hello')) {
                return knowledge[0].reply;
            }
            return 'Try asking about Rahul\'s skills, experience at OptigoApps, projects, test suites, automation goal, or contact info — or click a quick chip below.';
        };

        panel.querySelectorAll('.ai-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                const item = knowledge.find(k => k.key === chip.dataset.aiKey);
                if (!item) return;
                appendMsg(item.label, 'user', false);
                setTimeout(() => appendMsg(item.reply, 'bot', true), 180);
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = input.value.trim();
            if (!text) return;
            appendMsg(text, 'user', false);
            input.value = '';
            setTimeout(() => appendMsg(resolveReply(text), 'bot', true), 220);
        });
    }
})();
