/* =========================================================
   CODING-BOOK.JS — Interactive 3D QA & Automation Playbook
   Open-Book Glassmorphic Spread + 3D Page Flip + Syntax HL
   ========================================================= */
(() => {
    const chapters = [
        {
            num: '01',
            tag: 'FOUNDATIONS',
            title: 'STLC & QA Blueprint',
            file: 'stlc-guide.md',
            lang: 'markdown',
            notes: [
                'Start with Requirement Analysis — question ambiguous specs and edge cases before coding begins.',
                'Prioritize Risk-Based Testing: payment, auth, and data-mutation flows always get P1 coverage.',
                'Keep a clean Traceability Matrix linking every requirement ID to passing/failing test cases.'
            ],
            tip: 'Pro Tip: Write negative & boundary cases first — that is where most production bugs hide.',
            code: `# STLC Execution Checklist (v2.6)
## 01. Smoke Gate
- [x] App builds & serves HTTP 200
- [x] Login / JWT session works
- [x] Core DB read/write verified

## 02. Core Coverage
- Functional   : Happy path + state transitions
- Negative     : Invalid inputs, expired tokens
- Boundary BVA : 0, -1, max+1, empty strings
- UI / Mobile  : 375px, 768px, 1440px viewports

## 03. Exit Criteria
> 0 Critical/P1 bugs open & >= 95% suite pass`
        },
        {
            num: '02',
            tag: 'DEFECT LOGGING',
            title: 'Pro Bug Report Format',
            file: 'BUG-LPU-042.md',
            lang: 'markdown',
            notes: [
                'A great bug report lets any developer reproduce the defect in under 60 seconds without asking you.',
                'Always separate Severity (business/system impact) from Priority (fix urgency).',
                'Attach environment details, console/network response, and exact payload.'
            ],
            tip: 'Pro Tip: Use an action-driven title: [Module] Exact broken behavior under specific condition.',
            code: `### [BUG-LPU-042] Duplicate QR Debit on Double-Click
- Severity : High  |  Priority : P1
- Status   : Verified & Closed
- Tool     : JIRA  |  Module   : Wallet Payment
- Env      : Chrome 124 / Windows 11 & Android

Steps to Reproduce:
1. Login with balance >= 500 coins.
2. Open QR Payment, enter amount = 100.
3. Rapidly double-click "Pay Now".

Expected: Button disables on click 1; debit 100.
Actual  : 2x POST /api/payment fired; debit 200.`
        },
        {
            num: '03',
            tag: 'API TESTING',
            title: 'Postman Assertions',
            file: 'wallet-tests.js',
            lang: 'javascript',
            notes: [
                'Validate more than just HTTP 200 — assert schema, response time, data types, and business math.',
                'Test unauthorized (401), forbidden (403), invalid payload (400), and missing resource (404).',
                'Always chain environment variables (jwtToken, txnId) for automated collection runs.'
            ],
            tip: 'Pro Tip: Run negative API tests with Postman Collection Runner before every sprint release.',
            code: `// Postman Test Script — POST /api/v1/wallet/transfer
pm.test("Status code is 200 OK", () => {
  pm.response.to.have.status(200);
});

pm.test("Response time < 500ms", () => {
  pm.expect(pm.response.responseTime).to.be.below(500);
});

const res = pm.response.json();
pm.test("Balance debited accurately", () => {
  const prev = Number(pm.environment.get("prevBalance"));
  pm.expect(res.success).to.eql(true);
  pm.expect(res.data.updatedBalance).to.eql(prev - 150);
  pm.environment.set("lastTxnId", res.data.txnId);
});`
        },
        {
            num: '04',
            tag: 'AUTOMATION',
            title: 'Playwright Starter Spec',
            file: 'wallet.spec.ts',
            lang: 'typescript',
            notes: [
                'Use user-facing locators (getByRole, getByLabel) instead of fragile CSS/XPath selectors.',
                'Playwright auto-waits for elements to be actionable — skip hard sleep() calls.',
                'Verify both UI feedback and backend API status in critical end-to-end flows.'
            ],
            tip: 'Roadmap Goal: Transitioning core manual regression suites into fast Playwright CI runs.',
            code: `import { test, expect } from '@playwright/test';

test('rejects negative wallet transfer', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('student@lpu.in');
  await page.getByLabel('Password').fill(process.env.QA_PASS!);
  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.getByLabel('Amount').fill('-50');
  await page.getByRole('button', { name: 'Pay Now' }).click();

  await expect(page.getByRole('alert'))
    .toContainText('must be greater than 0');
});`
        },
        {
            num: '05',
            tag: 'ARCHITECTURE',
            title: 'Page Object Model (POM)',
            file: 'WalletPage.ts',
            lang: 'typescript',
            notes: [
                'POM keeps UI locators in dedicated classes so a redesign only requires editing 1 file.',
                'Write clean action methods (transferCoins) instead of scattering clicks across test files.',
                'Keep assertions inside *.spec.ts files for crystal-clear test failure reports.'
            ],
            tip: 'Pro Tip: Combine POM with GitHub Actions to run smoke suites automatically on every PR.',
            code: `import { Page, Locator } from '@playwright/test';

export class WalletPage {
  readonly amountInput: Locator;
  readonly payButton: Locator;
  readonly balanceText: Locator;

  constructor(private readonly page: Page) {
    this.amountInput = page.getByLabel('Amount');
    this.payButton = page.getByRole('button', { name: 'Pay Now' });
    this.balanceText = page.getByTestId('wallet-balance');
  }

  async transferCoins(amount: number) {
    await this.amountInput.fill(String(amount));
    await this.payButton.click();
  }
}`
        },
        {
            num: '06',
            tag: 'DATABASE QA',
            title: 'SQL Data Verification',
            file: 'verify_txns.sql',
            lang: 'sql',
            notes: [
                'Never trust UI success toast alone — verify the persisted row directly in MySQL or MongoDB.',
                'Check for duplicate ledger entries, orphan foreign keys, and negative wallet balances.',
                'Use GROUP BY + HAVING COUNT(*) > 1 to instantly catch double-debit concurrency bugs.'
            ],
            tip: 'Pro Tip: Pair Postman API responses with SQL queries for true full-stack QA confidence.',
            code: `-- Catch duplicate transactions within same minute
SELECT sender_id, amount, COUNT(*) AS hits
FROM wallet_transactions
WHERE created_at >= NOW() - INTERVAL 1 DAY
GROUP BY sender_id, amount, DATE_FORMAT(created_at, '%Y-%m-%d %H:%i')
HAVING COUNT(*) > 1;

-- Verify sender balance never drops below zero
SELECT user_id, balance
FROM wallets
WHERE balance < 0;`
        }
    ];

    function escapeHtml(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function highlightCode(code, lang) {
        if (lang === 'markdown') {
            return escapeHtml(code)
                .split('\n')
                .map(line => {
                    if (/^#{1,3}\s/.test(line)) return `<span class="tok-kw">${line}</span>`;
                    if (/^(&gt;)/.test(line)) return `<span class="tok-str">${line}</span>`;
                    if (/^-\s*\[x\]/.test(line)) return line.replace('[x]', '<span class="tok-ok">[x]</span>');
                    if (/^(Steps|Expected|Actual)/.test(line)) return line.replace(/^([A-Za-z]+)/, '<span class="tok-fn">$1</span>');
                    return line;
                })
                .join('\n');
        }
        // Single-pass tokenizer so generated <span> tags are never re-matched
        const pattern = lang === 'sql'
            ? /(--[^\n]*)|('[^'\n]*'|"[^"\n]*")|\b(SELECT|FROM|WHERE|GROUP BY|HAVING|COUNT|AS|AND|INTERVAL|NOW|DAY)\b|\b(\d+)\b/g
            : /(\/\/[^\n]*)|('[^'\n]*'|"[^"\n]*")|\b(import|from|export|class|readonly|constructor|private|async|await|const|let|new|return|test|expect|Number)\b|\b(\d+)\b/g;

        return escapeHtml(code).replace(pattern, (match, comment, str, kw, num) => {
            if (comment) return `<span class="tok-com">${comment}</span>`;
            if (str) return `<span class="tok-str">${str}</span>`;
            if (kw) return `<span class="tok-kw">${kw}</span>`;
            if (num) return `<span class="tok-num">${num}</span>`;
            return match;
        });
    }

    function renderLines(code, lang) {
        const lines = highlightCode(code, lang).split('\n');
        return lines
            .map((content, idx) => `<div class="cb-line"><span class="cb-ln">${String(idx + 1).padStart(2, '0')}</span><span class="cb-txt">${content || ' '}</span></div>`)
            .join('');
    }

    document.addEventListener('DOMContentLoaded', () => {
        const mount = document.getElementById('codingBookMount');
        if (!mount) return;

        let current = 0;
        let flipping = false;

        mount.innerHTML = `
            <div class="cb-chapters" role="tablist" aria-label="Coding Book Chapters">
                ${chapters.map((ch, idx) => `
                    <button type="button" class="cb-ch-btn ${idx === 0 ? 'active' : ''}" data-ch="${idx}" role="tab">
                        <span class="cb-ch-num">${ch.num}</span>
                        <span>${ch.title}</span>
                    </button>
                `).join('')}
            </div>

            <div class="cb-stage">
                <div class="cb-book" id="cbBook">
                    <div class="cb-ribbon" aria-hidden="true"></div>
                    <div class="cb-spine" aria-hidden="true"></div>

                    <!-- Left Page: Chapter Notes -->
                    <article class="cb-page cb-page-left" id="cbPageLeft">
                        <div class="cb-page-top">
                            <span class="cb-meta-tag" id="cbTag"></span>
                            <span class="cb-page-no" id="cbLeftNo"></span>
                        </div>
                        <h3 class="cb-title" id="cbTitle"></h3>
                        <p class="cb-file-ref"><i class="fas fa-book-open"></i> Chapter <span id="cbNum"></span> • Field Notes</p>
                        <ul class="cb-notes" id="cbNotes"></ul>
                        <div class="cb-tip" id="cbTip"></div>
                        <div class="cb-left-foot">
                            <span>RAHUL.QA HANDBOOK</span>
                            <span>EDITION 2026</span>
                        </div>
                    </article>

                    <!-- Right Page: Code Editor Page -->
                    <article class="cb-page cb-page-right" id="cbPageRight">
                        <div class="cb-code-head">
                            <div class="cb-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                            <span class="cb-filename" id="cbFilename"></span>
                            <button type="button" class="cb-copy-btn" id="cbCopyBtn" title="Copy snippet">
                                <i class="fas fa-copy"></i> Copy
                            </button>
                        </div>
                        <div class="cb-code-body" id="cbCodeBody"></div>
                        <div class="cb-right-foot">
                            <span id="cbLang"></span>
                            <span class="cb-page-no" id="cbRightNo"></span>
                        </div>
                    </article>
                </div>
            </div>

            <div class="cb-controls">
                <button type="button" class="btn-small btn-outline" id="cbPrevBtn"><i class="fas fa-chevron-left"></i> Prev Page</button>
                <div class="cb-progress-wrap">
                    <span id="cbProgressLabel">Chapter 01 of 06</span>
                    <div class="cb-progress-bar"><span id="cbProgressFill"></span></div>
                </div>
                <button type="button" class="btn-small" id="cbNextBtn">Next Page <i class="fas fa-chevron-right"></i></button>
            </div>
        `;

        const book = mount.querySelector('#cbBook');
        const chBtns = mount.querySelectorAll('.cb-ch-btn');
        const copyBtn = mount.querySelector('#cbCopyBtn');
        const prevBtn = mount.querySelector('#cbPrevBtn');
        const nextBtn = mount.querySelector('#cbNextBtn');

        function applyChapter(idx) {
            const ch = chapters[idx];
            mount.querySelector('#cbTag').textContent = ch.tag;
            mount.querySelector('#cbLeftNo').textContent = `p.${idx * 2 + 1}`;
            mount.querySelector('#cbRightNo').textContent = `p.${idx * 2 + 2}`;
            mount.querySelector('#cbTitle').textContent = ch.title;
            mount.querySelector('#cbNum').textContent = ch.num;
            mount.querySelector('#cbNotes').innerHTML = ch.notes.map(n => `<li>${n}</li>`).join('');
            mount.querySelector('#cbTip').innerHTML = `<i class="fas fa-lightbulb"></i> <span>${ch.tip}</span>`;
            mount.querySelector('#cbFilename').textContent = ch.file;
            mount.querySelector('#cbLang').textContent = ch.lang.toUpperCase();
            mount.querySelector('#cbCodeBody').innerHTML = renderLines(ch.code, ch.lang);
            mount.querySelector('#cbProgressLabel').textContent = `Chapter ${ch.num} of ${String(chapters.length).padStart(2, '0')}`;
            mount.querySelector('#cbProgressFill').style.width = `${((idx + 1) / chapters.length) * 100}%`;

            chBtns.forEach((b, i) => {
                b.classList.toggle('active', i === idx);
                b.setAttribute('aria-selected', String(i === idx));
            });
        }

        function goTo(targetIdx, dir = 1) {
            const next = (targetIdx + chapters.length) % chapters.length;
            if (next === current || flipping) return;
            flipping = true;
            book.classList.add(dir > 0 ? 'cb-flip-next' : 'cb-flip-prev');
            setTimeout(() => {
                current = next;
                applyChapter(current);
            }, 190);
            setTimeout(() => {
                book.classList.remove('cb-flip-next', 'cb-flip-prev');
                flipping = false;
            }, 420);
        }

        chBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.dataset.ch);
                goTo(idx, idx > current ? 1 : -1);
            });
        });

        prevBtn.addEventListener('click', () => goTo(current - 1, -1));
        nextBtn.addEventListener('click', () => goTo(current + 1, 1));

        copyBtn.addEventListener('click', async () => {
            const ch = chapters[current];
            try {
                await navigator.clipboard.writeText(ch.code);
                copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
                setTimeout(() => { copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy'; }, 1600);
            } catch {
                copyBtn.innerHTML = '<i class="fas fa-copy"></i> Ready';
                setTimeout(() => { copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy'; }, 1400);
            }
        });

        // Subtle keyboard support when focused inside book section
        mount.closest('section')?.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') goTo(current + 1, 1);
            if (e.key === 'ArrowLeft') goTo(current - 1, -1);
        });

        applyChapter(0);
    });
})();
