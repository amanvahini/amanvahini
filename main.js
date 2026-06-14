/* ==========================================
   AetherFlow JavaScript Interactive Features
========================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Header Scroll Effect
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle Placeholder
    const menuToggle = document.getElementById('menu-toggle');
    menuToggle.addEventListener('click', () => {
        alert('Mobile navigation menu option. In a fully-implemented production application, this opens a responsive side drawer.');
    });

    // 3. Pricing Toggle Logic
    const billingToggle = document.getElementById('billing-toggle');
    const labelMonthly = document.getElementById('label-monthly');
    const labelYearly = document.getElementById('label-yearly');
    
    const priceDev = document.getElementById('price-dev-val');
    const priceEnt = document.getElementById('price-ent-val');
    const periodStarter = document.getElementById('price-starter-period');
    const periodDev = document.getElementById('price-dev-period');
    const periodEnt = document.getElementById('price-ent-period');

    // Prices
    const prices = {
        monthly: { dev: '12', ent: '49', period: '/mo' },
        yearly: { dev: '9', ent: '39', period: '/mo, billed annually' }
    };

    billingToggle.addEventListener('change', () => {
        const isYearly = billingToggle.checked;
        
        // Update active labels
        if (isYearly) {
            labelYearly.classList.add('active');
            labelMonthly.classList.remove('active');
            
            // Animate transition of values
            animateValue(priceDev, parseInt(prices.monthly.dev), parseInt(prices.yearly.dev), 300);
            animateValue(priceEnt, parseInt(prices.monthly.ent), parseInt(prices.yearly.ent), 300);
            
            setTimeout(() => {
                periodStarter.textContent = '/mo, billed annually';
                periodDev.textContent = '/mo, billed annually';
                periodEnt.textContent = '/mo, billed annually';
            }, 150);
        } else {
            labelMonthly.classList.add('active');
            labelYearly.classList.remove('active');
            
            animateValue(priceDev, parseInt(prices.yearly.dev), parseInt(prices.monthly.dev), 300);
            animateValue(priceEnt, parseInt(prices.yearly.ent), parseInt(prices.monthly.ent), 300);
            
            setTimeout(() => {
                periodStarter.textContent = '/mo';
                periodDev.textContent = '/mo';
                periodEnt.textContent = '/mo';
            }, 150);
        }
    });

    // Helper to animate number changes
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // 4. Antigravity Commit Simulation Logic
    const triggerBtn = document.getElementById('btn-trigger-pulse');
    const terminal = document.getElementById('terminal-content');
    
    // Status Tracker elements
    const statusBadge = document.getElementById('live-status-badge');
    const stepCommit = document.getElementById('step-commit');
    const stepBuild = document.getElementById('step-build');
    const stepFtp = document.getElementById('step-ftp');
    const stepLive = document.getElementById('step-live');
    
    // Dashboard visual SVG and Nodes
    const lineWorkspaceGithub = document.getElementById('line-workspace-github');
    const lineGithubLive = document.getElementById('line-github-live');
    const nodeAntigravity = document.getElementById('node-antigravity');
    const nodeGithub = document.getElementById('node-github');
    const nodeLive = document.getElementById('node-live');

    let isSimulating = false;

    triggerBtn.addEventListener('click', () => {
        if (isSimulating) return;
        isSimulating = true;
        triggerBtn.disabled = true;
        triggerBtn.textContent = 'Syncing...';

        // Reset Terminal
        terminal.innerHTML = '';
        
        // Reset Tracker
        statusBadge.className = 'status-badge status-deploying';
        statusBadge.textContent = 'Syncing...';
        
        [stepCommit, stepBuild, stepFtp, stepLive].forEach(el => {
            el.className = 'step-line';
            el.querySelector('i').className = 'fa-solid fa-circle';
        });
        
        // Reset Dashboard Visuals
        lineWorkspaceGithub.classList.remove('active');
        lineGithubLive.classList.remove('active');
        [nodeAntigravity, nodeGithub, nodeLive].forEach(el => el.style.transform = 'scale(1)');

        // Step 1: Run terminal commit
        appendTerminalLine('antigravity:~/workspace$ git add .', 0);
        appendTerminalLine('antigravity:~/workspace$ git commit -m "Optimize design for InfinityFree"', 800);
        appendTerminalLine('[main f9a2b8c] Optimize design for InfinityFree', 1400);
        appendTerminalLine(' 2 files changed, 18 insertions(+), 3 deletions(-)', 1800);
        appendTerminalLine('antigravity:~/workspace$ git push origin main', 2400);
        appendTerminalLine('Pushing to github.com:aetherflow/project.git...', 3000, 't-process');
        
        // Step 2: GitHub webhook triggers
        setTimeout(() => {
            appendTerminalLine('✓ Push successful! GitHub Action webhook triggered.', 0, 't-success');
            
            // Update tracker step 1
            stepCommit.classList.add('completed');
            stepCommit.querySelector('i').className = 'fa-solid fa-circle-check';
            
            // Pulsate first node
            nodeAntigravity.style.transform = 'scale(1.1)';
            lineWorkspaceGithub.classList.add('active');
            
            // Move tracker step 2 to active
            stepBuild.classList.add('active');
            stepBuild.querySelector('i').className = 'fa-solid fa-circle-notch fa-spin';
        }, 3800);

        // Step 3: Build Assets on Github Runner
        setTimeout(() => {
            // Update tracker step 2
            stepBuild.classList.remove('active');
            stepBuild.classList.add('completed');
            stepBuild.querySelector('i').className = 'fa-solid fa-circle-check';
            
            // Pulsate github node
            nodeAntigravity.style.transform = 'scale(1)';
            nodeGithub.style.transform = 'scale(1.1)';
            
            // Move tracker step 3 to active
            stepFtp.classList.add('active');
            stepFtp.querySelector('i').className = 'fa-solid fa-circle-notch fa-spin';
        }, 5800);

        // Step 4: FTP Transfer to InfinityFree
        setTimeout(() => {
            // Update tracker step 3
            stepFtp.classList.remove('active');
            stepFtp.classList.add('completed');
            stepFtp.querySelector('i').className = 'fa-solid fa-circle-check';
            
            // Enable line 2 dash
            lineGithubLive.classList.add('active');
            
            // Pulsate live node
            nodeGithub.style.transform = 'scale(1)';
            nodeLive.style.transform = 'scale(1.1)';
            
            // Move tracker step 4 to active
            stepLive.classList.add('active');
            stepLive.querySelector('i').className = 'fa-solid fa-circle-notch fa-spin';
        }, 8000);

        // Step 5: Live online!
        setTimeout(() => {
            // Update tracker step 4
            stepLive.classList.remove('active');
            stepLive.classList.add('completed');
            stepLive.querySelector('i').className = 'fa-solid fa-circle-check';
            
            nodeLive.style.transform = 'scale(1)';
            
            // Update badge to Live
            statusBadge.className = 'status-badge status-live';
            statusBadge.textContent = 'Live';
            
            // Reset button
            triggerBtn.disabled = false;
            triggerBtn.textContent = 'Simulate Antigravity Commit';
            isSimulating = false;
        }, 10000);
    });

    // Helper to add lines to terminal simulation
    function appendTerminalLine(text, delay, className = '') {
        setTimeout(() => {
            const line = document.createElement('div');
            line.className = 'terminal-line';
            if (className) {
                line.classList.add(className);
            }
            
            if (text.startsWith('antigravity')) {
                const parts = text.split('$ ');
                line.innerHTML = `<span class="t-prompt">${parts[0]}$ </span>${parts[1]}`;
            } else {
                line.textContent = text;
            }
            
            terminal.appendChild(line);
            // Scroll to bottom
            terminal.scrollTop = terminal.scrollHeight;
        }, delay);
    }

    // 5. Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    const feedbackOverlay = document.getElementById('form-feedback');
    const resetFeedbackBtn = document.getElementById('btn-feedback-reset');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show success animation overlay
        feedbackOverlay.classList.add('active');
    });

    resetFeedbackBtn.addEventListener('click', () => {
        feedbackOverlay.classList.remove('active');
        contactForm.reset();
    });
});
