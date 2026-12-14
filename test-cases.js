document.addEventListener('DOMContentLoaded', () => {
    // Theme Persistence
    const htmlEl = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);

    function syncThemeIcon(theme) {
        if (!themeToggle) return;
        themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
    syncThemeIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const nextTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            htmlEl.setAttribute('data-theme', nextTheme);
            localStorage.setItem('portfolio_theme', nextTheme);
            syncThemeIcon(nextTheme);
            showToast(`Switched to ${nextTheme === 'dark' ? 'Dark' : 'Light'} Mode`);
        });
    }

    // Mobile Menu
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const open = navLinks.classList.toggle('active');
            hamburger.classList.toggle('active', open);
            hamburger.setAttribute('aria-expanded', String(open));
        });
        navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }));
    }

    // Scroll Progress
    const scrollProgress = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgress && docHeight > 0) {
            scrollProgress.style.width = `${(window.scrollY / docHeight) * 100}%`;
        }
    });

    // Toast
    const toast = document.getElementById('toast');
    let toastTimer;
    function showToast(msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
    }

    // Compiled Test Cases Data (from live testing + resume test scenarios)
    const testCases = [
        // DM-Lace Surat (8 cases)
        {
            id: 'TC_DML_01',
            project: 'dmlace',
            projectName: 'DM-Lace Surat',
            module: 'Routing & Page Load',
            scenario: 'Verify all primary pages load with HTTP 200 status',
            type: 'Functional',
            priority: 'P1',
            status: 'PASS',
            pre: 'Live production URL https://dm-lace.vercel.app is reachable.',
            steps: ['Open /, /designs, /about, and /contact in Chrome.', 'Verify HTTP status codes and page titles.'],
            expected: 'All 4 routes load with HTTP 200 and accurate page titles.',
            actual: 'All 4 routes returned HTTP 200 with valid SEO titles.'
        },
        {
            id: 'TC_DML_02',
            project: 'dmlace',
            projectName: 'DM-Lace Surat',
            module: 'Gallery Images',
            scenario: 'Verify all catalog & gallery images render without 404 errors',
            type: 'UI',
            priority: 'P1',
            status: 'PASS',
            pre: 'User navigates to / and /designs.',
            steps: ['Scroll through / and /designs.', 'Inspect all <img> elements for broken assets or 404 responses.'],
            expected: 'All 9 homepage images and 20 /designs images render cleanly.',
            actual: 'All images loaded after scroll with valid dimensions and 0 broken URLs.'
        },
        {
            id: 'TC_DML_03',
            project: 'dmlace',
            projectName: 'DM-Lace Surat',
            module: 'Design Filters',
            scenario: 'Verify category filter tabs update gallery count accurately',
            type: 'Functional',
            priority: 'P1',
            status: 'PASS',
            pre: 'User is on /designs page.',
            steps: ['Click All, Sequence, Gota Patti, and Fancy filter buttons.', 'Count displayed design cards for each category.'],
            expected: 'All shows 19, Sequence 7, Gota Patti 4, Fancy 8 cards.',
            actual: 'Category counts matched (19 / 7 / 4 / 8) on single clicks.'
        },
        {
            id: 'TC_DML_04',
            project: 'dmlace',
            projectName: 'DM-Lace Surat',
            module: 'Design Filters (Stress)',
            scenario: 'Verify rapid switching between category tabs does not overlap cards',
            type: 'UI',
            priority: 'P2',
            status: 'FAIL',
            pre: 'User is on /designs page.',
            steps: ['Rapidly click Sequence -> Gota Patti -> Cotton -> Fancy within 1 second.', 'Observe Framer Motion layout positioning.'],
            expected: 'Cards animate cleanly without overlapping each other.',
            actual: 'Framer Motion layout animation overlapped Cotton cards behind Fancy/Zari cards (BUG-DML-002).'
        },
        {
            id: 'TC_DML_05',
            project: 'dmlace',
            projectName: 'DM-Lace Surat',
            module: 'Contact Form',
            scenario: 'Verify empty Contact Enquiry submission is blocked by validation',
            type: 'Negative',
            priority: 'P1',
            status: 'PASS',
            pre: 'User is on /contact.',
            steps: ['Leave Name, Email, Message empty.', 'Click "Submit Enquiry" button.'],
            expected: 'Form blocks submission and prompts required fields.',
            actual: 'HTML5 required validation blocked empty submission cleanly.'
        },
        {
            id: 'TC_DML_06',
            project: 'dmlace',
            projectName: 'DM-Lace Surat',
            module: 'Contact Page UI',
            scenario: 'Verify "Send Enquiry" form & "Call Now" CTA visibility',
            type: 'UI',
            priority: 'P1',
            status: 'FAIL',
            pre: 'User opens / and /contact at 1280x800 resolution.',
            steps: ['Scroll to "Ready to Start Your Project?" on / and form on /contact.', 'Verify contrast and visibility of CTA buttons and form inputs.'],
            expected: 'All CTA buttons and form controls are clearly visible with high contrast.',
            actual: 'Call Now / WhatsApp links invisible in screenshot; /contact form appeared dimmed (BUG-DML-001).'
        },
        {
            id: 'TC_DML_07',
            project: 'dmlace',
            projectName: 'DM-Lace Surat',
            module: 'Mobile Navigation',
            scenario: 'Verify mobile hamburger drawer opens without overlapping controls',
            type: 'UI',
            priority: 'P2',
            status: 'FAIL',
            pre: 'Viewport set to 390x844 mobile.',
            steps: ['Tap hamburger menu icon on /.', 'Inspect drawer header, close button, and footer badge.'],
            expected: 'Single close button, clean logo, and no badge overlap.',
            actual: 'Duplicate logo & overlapping close (X) buttons; "Built by Rahul Jangu" badge overlapped text (BUG-DML-003).'
        },
        {
            id: 'TC_DML_08',
            project: 'dmlace',
            projectName: 'DM-Lace Surat',
            module: 'Gallery Card Interaction',
            scenario: 'Verify clicking a design card opens detail preview or zoom view',
            type: 'Functional',
            priority: 'P3',
            status: 'PASS',
            pre: 'User is on /designs.',
            steps: ['Click on any lace design card.', 'Observe UI interaction.'],
            expected: 'Showcase card displays overlay / view cleanly without console errors.',
            actual: 'Card rendered with hover overlay and 0 console errors (no lightbox modal implemented).'
        },

        // LPU Coin (8 cases)
        {
            id: 'TC_LPU_01',
            project: 'lpucoin',
            projectName: 'LPU Coin',
            module: 'Authentication',
            scenario: 'Verify empty & invalid email format login inputs are rejected',
            type: 'Negative',
            priority: 'P1',
            status: 'PASS',
            pre: 'User is on /login.',
            steps: ['Click Sign In with empty fields.', 'Enter "invalid-email" and click Sign In.'],
            expected: 'Client validation blocks submit and shows field warning.',
            actual: 'HTML5 required & email validation blocked both invalid attempts.'
        },
        {
            id: 'TC_LPU_02',
            project: 'lpucoin',
            projectName: 'LPU Coin',
            module: 'Login API & Cold Start',
            scenario: 'Verify login handles backend cold start / timeout without freezing UI',
            type: 'API',
            priority: 'P1',
            status: 'FAIL',
            pre: 'Render backend in cold-start state; user enters valid-format email on /login.',
            steps: ['Submit login form.', 'Monitor Network call to POST /api/auth/get-face-data and UI overlay.'],
            expected: 'Timeout/error handled gracefully with retry message and unlocked UI.',
            actual: 'Initial stalled request (status 0) left UI stuck on "Scanning node..." overlay (BUG-LPU-001).'
        },
        {
            id: 'TC_LPU_03',
            project: 'lpucoin',
            projectName: 'LPU Coin',
            module: 'Login API (404)',
            scenario: 'Verify Postman / API response for unregistered email on get-face-data',
            type: 'API',
            priority: 'P1',
            status: 'PASS',
            pre: 'Backend is awake; test email nonexistent@lpu.in.',
            steps: ['Send POST /api/auth/get-face-data with unregistered email.', 'Inspect response status and JSON payload.'],
            expected: 'Returns HTTP 404 with {"message":"User not found"}.',
            actual: 'API returned HTTP 404 {"message":"User not found"} as expected.'
        },
        {
            id: 'TC_LPU_04',
            project: 'lpucoin',
            projectName: 'LPU Coin',
            module: 'System Recovery',
            scenario: 'Verify "Forgot Password?" opens System Recovery modal & Abort closes it',
            type: 'Functional',
            priority: 'P2',
            status: 'PASS',
            pre: 'User is on /login.',
            steps: ['Click "Forgot Password?".', 'Verify Request Key & Abort buttons, then click Abort.'],
            expected: 'Recovery panel opens and closes cleanly.',
            actual: 'System Recovery modal opened and aborted cleanly.'
        },
        {
            id: 'TC_LPU_05',
            project: 'lpucoin',
            projectName: 'LPU Coin',
            module: 'Enrollment (Signup)',
            scenario: 'Verify Student & Vendor tabs and OTP required validation on Enroll panel',
            type: 'Functional',
            priority: 'P2',
            status: 'PASS',
            pre: 'User clicks "Enroll Node" on /login.',
            steps: ['Switch between Student and Vendor tabs.', 'Click "Request OTP" with empty fields.'],
            expected: 'Tabs switch cleanly and empty Request OTP shows validation prompt.',
            actual: 'Both role tabs switched and required validation blocked empty OTP request.'
        },
        {
            id: 'TC_LPU_06',
            project: 'lpucoin',
            projectName: 'LPU Coin',
            module: 'Mobile Layout',
            scenario: 'Verify /login mobile layout spacing at 390x844 viewport',
            type: 'UI',
            priority: 'P2',
            status: 'FAIL',
            pre: 'Viewport set to 390x844.',
            steps: ['Load /login on mobile viewport.', 'Inspect vertical alignment and spacing above SIGN IN card.'],
            expected: 'Card centers cleanly without excessive blank top gap.',
            actual: 'Main container height 1019px left ~300px empty black gap above SIGN IN card (BUG-LPU-002).'
        },
        {
            id: 'TC_LPU_07',
            project: 'lpucoin',
            projectName: 'LPU Coin',
            module: 'Wallet Transfer (BVA)',
            scenario: 'Verify boundary amounts (0 and -50) are rejected on wallet transfer',
            type: 'Boundary',
            priority: 'P1',
            status: 'PASS',
            pre: 'Authenticated wallet transfer endpoint / Postman test.',
            steps: ['Send transfer request with amount = 0 and amount = -50.', 'Verify validation response.'],
            expected: 'Transfer rejected with HTTP 400 validation error and zero balance change.',
            actual: 'Negative/zero boundary inputs rejected cleanly.'
        },
        {
            id: 'TC_LPU_08',
            project: 'lpucoin',
            projectName: 'LPU Coin',
            module: 'Payment Integration',
            scenario: 'Verify dual-currency wallet balance updates after QR payment',
            type: 'API',
            priority: 'P1',
            status: 'PASS',
            pre: 'Sender and receiver accounts active with sufficient balance.',
            steps: ['Execute POST /api/v1/wallet/transfer via Postman.', 'Verify sender debit, receiver credit, and history row.'],
            expected: 'HTTP 200 OK with real-time updated balance and transaction log.',
            actual: 'Verified atomic balance update and transaction history entry.'
        },

        // LPU Neural Hub (8 cases)
        {
            id: 'TC_NH_01',
            project: 'neuralhub',
            projectName: 'LPU Neural Hub',
            module: 'Authentication',
            scenario: 'Verify password visibility eye toggle and empty/invalid email guards',
            type: 'Functional',
            priority: 'P1',
            status: 'PASS',
            pre: 'User is on / login screen.',
            steps: ['Submit empty form and invalid email.', 'Click eye icon next to password input.'],
            expected: 'Invalid inputs blocked; eye icon toggles input type password <-> text.',
            actual: 'Validation blocked invalid inputs and eye icon toggled visibility.'
        },
        {
            id: 'TC_NH_02',
            project: 'neuralhub',
            projectName: 'LPU Neural Hub',
            module: 'Role Selection',
            scenario: 'Verify /select-role routes Student, Faculty, and HOD to registration',
            type: 'Functional',
            priority: 'P1',
            status: 'PASS',
            pre: 'User clicks "Register Here" on /.',
            steps: ['Click Student, Faculty, and HOD role cards on /select-role.'],
            expected: 'Routes to /register?role=student, faculty, and hod respectively.',
            actual: 'All 3 role cards navigated to matching query-param registration routes.'
        },
        {
            id: 'TC_NH_03',
            project: 'neuralhub',
            projectName: 'LPU Neural Hub',
            module: 'Client Password Rules',
            scenario: 'Verify registration enforces 8+ chars, 1 number, and 1 special char',
            type: 'Boundary',
            priority: 'P1',
            status: 'FAIL',
            pre: 'User is on /register?role=student.',
            steps: ['Enter weak 3-char password "abc" (no number, no special char).', 'Observe rule checklist and click Submit.'],
            expected: 'Checklist stays red/incomplete and blocks form submission.',
            actual: 'All 3 rules showed green checkmarks for "abc" and submitted POST /api/auth/register (BUG-NH-001).'
        },
        {
            id: 'TC_NH_04',
            project: 'neuralhub',
            projectName: 'LPU Neural Hub',
            module: 'Async Login State',
            scenario: 'Verify stale login error modal does not pop up after route navigation',
            type: 'Negative',
            priority: 'P1',
            status: 'FAIL',
            pre: 'Submit login during slow backend response, then navigate to /select-role.',
            steps: ['Click Login on /.', 'Immediately click "Register Here" before login API responds.'],
            expected: 'Pending request cancels on unmount; no modal appears on /select-role.',
            actual: 'Uncancelled HTTP 400 callback popped "Access Denied" modal over /select-role (BUG-NH-002).'
        },
        {
            id: 'TC_NH_05',
            project: 'neuralhub',
            projectName: 'LPU Neural Hub',
            module: 'RBAC Portals',
            scenario: 'Verify HOD, Student, and Faculty login & role-based dashboards',
            type: 'Functional',
            priority: 'P1',
            status: 'PASS',
            pre: 'Valid HOD (rahulhod@gmail.com), Student (gresimittal@gmail.com), Faculty (abhishek@gmail.com) accounts.',
            steps: ['Log in with each role on /.', 'Verify /hod, /student, and /faculty dashboards load backend data.'],
            expected: 'HTTP 200 login and accurate role-specific dashboards (stats, schedule, analytics).',
            actual: 'All 3 portals authenticated (HTTP 200) and loaded Rooms/Batches/Subjects/Timetable data.'
        },
        {
            id: 'TC_NH_06',
            project: 'neuralhub',
            projectName: 'LPU Neural Hub',
            module: 'HOD Room Scanner & Export',
            scenario: 'Verify Room Scanner availability & XLSX/PNG timetable export',
            type: 'Functional',
            priority: 'P2',
            status: 'PASS',
            pre: 'Logged in as HOD on /hod.',
            steps: ['Run Room Scanner for Day + Slot.', 'Export batch D2422 schedule as XLSX and PNG.'],
            expected: 'Scanner lists available rooms; XLSX and PNG files download cleanly.',
            actual: 'Found 9 available rooms; exported ERP_Format_D2422.xlsx (23.5KB) and Timetable_D2422.png.'
        },
        {
            id: 'TC_NH_07',
            project: 'neuralhub',
            projectName: 'LPU Neural Hub',
            module: 'Mobile Sidebar & Contrast',
            scenario: 'Verify /hod and /faculty sidebar & summary cards on 390x844 mobile & desktop',
            type: 'UI',
            priority: 'P2',
            status: 'FAIL',
            pre: 'Logged into /hod and /faculty on desktop and 390x844 mobile.',
            steps: ['Open /hod and /faculty at 390x844.', 'Check summary card contrast on /faculty and /hod All Schedules.'],
            expected: 'Mobile sidebar collapsed by default; summary cards have readable contrast.',
            actual: 'Sidebar opened by default covering 73% screen on mobile; /faculty Today cards white-on-light (BUG-NH-004).'
        },
        {
            id: 'TC_NH_08',
            project: 'neuralhub',
            projectName: 'LPU Neural Hub',
            module: 'AI Scheduler Clash & Rules',
            scenario: 'Verify AI Generator prevents cross-batch room/teacher clashes & enforces Daily Max Class',
            type: 'Functional',
            priority: 'P1',
            status: 'FAIL',
            pre: 'Batch D2422 occupies R-30-101 (Mon 09:00) and Teacher 50003 (Mon 11:00).',
            steps: ['Run AI Generator for D2421 with Daily Max Class = 0 and Fixed Subject Slots.', 'Inspect generated schedule for clashes with D2422.'],
            expected: 'Zero room/teacher clashes with D2422; Daily Max Class = 0 blocked or enforced.',
            actual: 'Assigned D2421 into R-30-101 & Teacher 50003 over D2422 slots; Daily Max Class = 0 ignored (BUG-NH-003).'
        }
    ];

    // Live Observed Defects Data
    const defects = [
        {
            id: 'BUG-DML-001',
            project: 'dmlace',
            projectName: 'DM-Lace Surat',
            severity: 'High',
            priority: 'P1',
            title: 'Invisible CTA links ("Call Now" / "WhatsApp Us") & dimmed Contact Enquiry form',
            env: 'Desktop 1280x800 • https://dm-lace.vercel.app/ & /contact',
            steps: '1. Open / and scroll to "Ready to Start Your Project?".\n2. Open /contact and scroll to "Send Enquiry".',
            expected: 'CTA buttons and enquiry form fields render with full opacity and readable contrast.',
            actual: 'CTA links invisible in rendered view; /contact form stayed dimmed / failed visibility check.'
        },
        {
            id: 'BUG-DML-002',
            project: 'dmlace',
            projectName: 'DM-Lace Surat',
            severity: 'Medium',
            priority: 'P2',
            title: 'Rapid category filter clicks overlap Framer Motion cards & low contrast tabs on /designs',
            env: 'Desktop 1280x800 • https://dm-lace.vercel.app/designs',
            steps: '1. Open /designs.\n2. Rapidly click Sequence -> Gota Patti -> Cotton -> Fancy.',
            expected: 'Cards re-layout cleanly; inactive tabs have clear readable contrast.',
            actual: 'Cotton cards occluded by Fancy/Zari cards during transition; inactive buttons had dark-on-dark contrast.'
        },
        {
            id: 'BUG-DML-003',
            project: 'dmlace',
            projectName: 'DM-Lace Surat',
            severity: 'Medium',
            priority: 'P2',
            title: 'Mobile drawer shows duplicate logo/close buttons & floating badge overlaps footer/CTAs',
            env: 'Mobile 390x844 & 862x698 • https://dm-lace.vercel.app/',
            steps: '1. Open / on 390x844 and tap hamburger menu.\n2. Scroll to footer on desktop.',
            expected: 'Single close button in drawer and zero overlap from floating credit badge.',
            actual: 'Drawer X overlapped navbar X with duplicate logo; "Built by Rahul Jangu" badge overlapped CTAs/footer.'
        },
        {
            id: 'BUG-LPU-001',
            project: 'lpucoin',
            projectName: 'LPU Coin',
            severity: 'High',
            priority: 'P1',
            title: 'UI stuck on "Scanning node..." overlay when Render backend stalls during cold start',
            env: 'Desktop Chrome • https://lpucoin.vercel.app/login',
            steps: '1. Enter valid-format email on /login while Render API is sleeping.\n2. Click Sign In.',
            expected: 'Loading overlay times out or shows "Server waking up, please retry" message.',
            actual: 'POST /api/auth/get-face-data stalled (status: 0), locking UI on "Scanning node...".'
        },
        {
            id: 'BUG-LPU-002',
            project: 'lpucoin',
            projectName: 'LPU Coin',
            severity: 'Low',
            priority: 'P3',
            title: 'Mobile login ~300px empty top gap, low-contrast "FORGOT PASSWORD?", and "En Roll" typo',
            env: 'Mobile 390x844 & Desktop • https://lpucoin.vercel.app/login',
            steps: '1. Open /login at 390x844.\n2. Open Enroll Node panel.',
            expected: 'Centered card, accessible contrast, and "Enroll" spelling.',
            actual: 'Main container 1019px left ~300px black top gap; heading split as "En Roll".'
        },
        {
            id: 'BUG-NH-001',
            project: 'neuralhub',
            projectName: 'LPU Neural Hub',
            severity: 'High',
            priority: 'P1',
            title: 'Client password validator passes weak 3-char "abc" with all green checkmarks',
            env: 'Desktop Chrome • https://lpu-neural-hub-s663.vercel.app/register?role=student',
            steps: '1. Open /register?role=student.\n2. Type "abc" in Password field and submit.',
            expected: '8+ chars, 1 number, 1 special char indicators stay unmet and block submit.',
            actual: 'All 3 indicators turned green and allowed POST /api/auth/register submission.'
        },
        {
            id: 'BUG-NH-002',
            project: 'neuralhub',
            projectName: 'LPU Neural Hub',
            severity: 'Medium',
            priority: 'P2',
            title: 'Uncancelled login error modal pops up over /select-role after user navigates away',
            env: 'Desktop Chrome • / -> /select-role',
            steps: '1. Click Login during slow cold start.\n2. Navigate to /select-role before response returns.',
            expected: 'In-flight request is aborted on route unmount.',
            actual: 'Delayed HTTP 400 response opened "Access Denied" modal over /select-role.'
        },
        {
            id: 'BUG-NH-003',
            project: 'neuralhub',
            projectName: 'LPU Neural Hub',
            severity: 'High',
            priority: 'P1',
            title: 'AI Generator creates cross-batch room/teacher clashes & ignores Daily Max Class = 0',
            env: 'HOD Portal • https://lpu-neural-hub-s663.vercel.app/hod',
            steps: '1. Generate timetable for D2421 with Daily Max Class = 0.\n2. Compare against live D2422 schedule.',
            expected: 'Occupied rooms/teachers excluded; Daily Max Class validated; Fixed Subject Slots keyed by subject code.',
            actual: 'Scheduled D2421 into R-30-101 & Teacher 50003 over D2422; Daily Max Class=0 scheduled 6 classes/day; duplicate "C++" dropdowns synced.'
        },
        {
            id: 'BUG-NH-004',
            project: 'neuralhub',
            projectName: 'LPU Neural Hub',
            severity: 'Medium',
            priority: 'P2',
            title: 'Mobile sidebar opens by default on 390x844 & white-on-light contrast on /faculty cards',
            env: 'Mobile 390x844 & Desktop • /hod & /faculty',
            steps: '1. Open /hod and /faculty at 390x844.\n2. Inspect /faculty Today summary cards and /hod All Schedules badges.',
            expected: 'Sidebar closed by default on mobile; readable contrast on all stat cards.',
            actual: 'Sidebar covered 73% of mobile screen; /faculty Weekly/Month cards nearly invisible white-on-light.'
        }
    ];

    // Populate Summary KPIs dynamically
    const passCount = testCases.filter(t => t.status === 'PASS').length;
    const failCount = testCases.filter(t => t.status === 'FAIL').length;
    const blockedCount = testCases.filter(t => t.status === 'BLOCKED').length;

    document.getElementById('kpiTotal').textContent = testCases.length;
    document.getElementById('kpiPass').textContent = passCount;
    document.getElementById('kpiFail').textContent = failCount;
    document.getElementById('kpiBlocked').textContent = blockedCount;
    document.getElementById('casesTabCount').textContent = testCases.length;
    document.getElementById('defectsTabCount').textContent = defects.length;

    // Elements
    const searchInput = document.getElementById('suiteSearchInput');
    const projectSelect = document.getElementById('projectFilterSelect');
    const typeSelect = document.getElementById('typeFilterSelect');
    const statusSelect = document.getElementById('statusFilterSelect');
    const resetBtn = document.getElementById('resetFiltersBtn');
    const tbody = document.getElementById('allTestCasesBody');
    const defectsGrid = document.getElementById('defectCardsGrid');
    const filterCountLabel = document.getElementById('suiteFilterCount');
    const casesEmpty = document.getElementById('casesEmptyState');
    const defectsEmpty = document.getElementById('defectsEmptyState');

    // Read ?project= query param if linked from portfolio project card
    const params = new URLSearchParams(window.location.search);
    const urlProject = params.get('project');
    if (urlProject && ['dmlace', 'lpucoin', 'neuralhub'].includes(urlProject)) {
        projectSelect.value = urlProject;
    }

    function statusClass(status) {
        if (status === 'PASS') return 'pass';
        if (status === 'FAIL') return 'fail';
        return 'blocked';
    }

    function renderAll() {
        const q = (searchInput.value || '').trim().toLowerCase();
        const proj = projectSelect.value;
        const type = typeSelect.value;
        const status = statusSelect.value;

        const filteredCases = testCases.filter(tc => {
            const matchProj = proj === 'all' || tc.project === proj;
            const matchType = type === 'all' || tc.type === type;
            const matchStatus = status === 'all' || tc.status === status;
            const matchQuery = !q || [tc.id, tc.projectName, tc.module, tc.scenario, tc.type, tc.expected, tc.actual]
                .some(v => v.toLowerCase().includes(q));
            return matchProj && matchType && matchStatus && matchQuery;
        });

        tbody.innerHTML = filteredCases.map(tc => `
            <tr>
                <td class="mono-id">${tc.id}</td>
                <td><span class="proj-badge">${tc.projectName}</span></td>
                <td>${tc.module}</td>
                <td>${tc.scenario}</td>
                <td>${tc.type}</td>
                <td><span class="prio-chip">${tc.priority}</span></td>
                <td><span class="status-pill ${statusClass(tc.status)}">${tc.status}</span></td>
                <td><button type="button" class="btn-small btn-outline view-tc-btn" data-tc-id="${tc.id}">Inspect</button></td>
            </tr>
        `).join('');

        filterCountLabel.textContent = `Showing ${filteredCases.length} of ${testCases.length} test cases`;
        casesEmpty.style.display = filteredCases.length === 0 ? 'block' : 'none';

        // Filter Defects
        const filteredDefects = defects.filter(d => {
            const matchProj = proj === 'all' || d.project === proj;
            const matchQuery = !q || [d.id, d.projectName, d.title, d.env, d.actual, d.severity]
                .some(v => v.toLowerCase().includes(q));
            return matchProj && matchQuery;
        });

        defectsGrid.innerHTML = filteredDefects.map(d => {
            const sevCls = d.severity === 'High' ? 'sev-high' : (d.severity === 'Medium' ? 'sev-med' : 'prio-high');
            return `
                <article class="defect-card">
                    <div class="artifact-top">
                        <div>
                            <span class="mono-id">${d.id} • ${d.projectName}</span>
                            <h3>${d.title}</h3>
                        </div>
                        <div class="badge-group">
                            <span class="qa-badge ${sevCls}">Severity: ${d.severity}</span>
                            <span class="qa-badge prio-high">${d.priority}</span>
                        </div>
                    </div>
                    <div class="artifact-meta">
                        <span><i class="fas fa-desktop"></i> ${d.env}</span>
                    </div>
                    <div class="defect-details">
                        <p><strong>Steps:</strong> ${d.steps.replace(/\n/g, ' ')}</p>
                        <p class="result-expected"><strong>Expected:</strong> ${d.expected}</p>
                        <p class="result-actual"><strong>Actual:</strong> ${d.actual}</p>
                    </div>
                </article>
            `;
        }).join('');

        defectsEmpty.style.display = filteredDefects.length === 0 ? 'block' : 'none';
    }

    // Bind Filters
    [searchInput, projectSelect, typeSelect, statusSelect].forEach(el => {
        el.addEventListener('input', renderAll);
        el.addEventListener('change', renderAll);
    });

    resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        projectSelect.value = 'all';
        typeSelect.value = 'all';
        statusSelect.value = 'all';
        renderAll();
        showToast('Filters reset');
    });

    // View Tabs (Test Cases vs Defect Log)
    const viewBtns = document.querySelectorAll('[data-suite-view]');
    const panels = document.querySelectorAll('.qa-panel');
    function activateSuiteView(viewId) {
        viewBtns.forEach(b => {
            const active = b.dataset.suiteView === viewId;
            b.classList.toggle('active', active);
            b.setAttribute('aria-selected', String(active));
        });
        panels.forEach(p => p.classList.toggle('active', p.id === viewId));
    }
    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => activateSuiteView(btn.dataset.suiteView));
    });
    if (window.location.hash === '#defects-view') {
        activateSuiteView('defects-view');
    }

    // Modal Inspection
    let activeTc = null;
    const tcModal = document.getElementById('tcDetailModal');
    tbody.addEventListener('click', (e) => {
        const btn = e.target.closest('.view-tc-btn');
        if (!btn) return;
        const tc = testCases.find(item => item.id === btn.dataset.tcId);
        if (!tc) return;
        activeTc = tc;

        document.getElementById('tcModalId').textContent = tc.id;
        const stEl = document.getElementById('tcModalStatus');
        stEl.textContent = tc.status;
        stEl.className = `status-pill ${statusClass(tc.status)}`;
        document.getElementById('tcModalPriority').textContent = tc.priority;
        document.getElementById('tcModalTitle').textContent = tc.scenario;
        document.getElementById('tcModalMeta').textContent = `${tc.projectName} • Module: ${tc.module} • Type: ${tc.type}`;
        document.getElementById('tcModalPre').textContent = tc.pre;
        document.getElementById('tcModalSteps').innerHTML = tc.steps.map(s => `<li>${s}</li>`).join('');
        document.getElementById('tcModalExpected').textContent = tc.expected;
        document.getElementById('tcModalActual').textContent = tc.actual;

        tcModal.classList.add('open');
        tcModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    });

    function closeTcModal() {
        tcModal.classList.remove('open');
        tcModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-close-modal="tcDetailModal"]').forEach(btn => {
        btn.addEventListener('click', closeTcModal);
    });
    tcModal.addEventListener('click', (e) => {
        if (e.target === tcModal) closeTcModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && tcModal.classList.contains('open')) closeTcModal();
    });

    document.getElementById('copyTcMdBtn').addEventListener('click', async () => {
        if (!activeTc) return;
        const md = `### ${activeTc.id} - ${activeTc.scenario}\n- **Project:** ${activeTc.projectName} | **Module:** ${activeTc.module}\n- **Type:** ${activeTc.type} | **Priority:** ${activeTc.priority} | **Status:** ${activeTc.status}\n- **Pre-conditions:** ${activeTc.pre}\n\n**Steps:**\n${activeTc.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n- **Expected:** ${activeTc.expected}\n- **Actual:** ${activeTc.actual}`;
        try {
            await navigator.clipboard.writeText(md);
            showToast(`Copied ${activeTc.id} to clipboard!`);
        } catch {
            showToast(`Ready: ${activeTc.id}`);
        }
    });

    // Export CSV
    document.getElementById('exportCsvBtn').addEventListener('click', () => {
        const headers = ['Test ID', 'Project', 'Module', 'Scenario', 'Type', 'Priority', 'Status', 'Pre-conditions', 'Steps', 'Expected Result', 'Actual Result'];
        const escapeCsv = (val) => `"${String(val).replace(/"/g, '""')}"`;
        const rows = testCases.map(tc => [
            tc.id, tc.projectName, tc.module, tc.scenario, tc.type, tc.priority, tc.status,
            tc.pre, tc.steps.join(' | '), tc.expected, tc.actual
        ].map(escapeCsv).join(','));

        const csvContent = [headers.map(escapeCsv).join(','), ...rows].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Rahul_Jangu_QA_Test_Suites.csv';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        showToast('Exported Rahul_Jangu_QA_Test_Suites.csv');
    });

    renderAll();
});
