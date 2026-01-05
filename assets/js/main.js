const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const state = {
    sessionStart: performance.now(),
};

function initNav() {
    const toggle = qs('.nav-toggle');
    const menu = qs('#nav-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
    });
}

function updateYear() {
    const el = qs('#year');
    if (el) el.textContent = new Date().getFullYear();
}

function heroParallax() {
    const media = qs('.hero-media');
    if (!media) return;
    window.addEventListener('scroll', () => {
        const offset = window.scrollY * 0.3;
        media.style.transform = `translateY(${offset}px)`;
    });
}

function revealOnScroll() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    qsa('section').forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });
}

function handleForms() {
    qsa('form[data-form]').forEach(form => {
        form.addEventListener('submit', event => {
            event.preventDefault();
            const response = form.querySelector('[data-response]');
            if (response) {
                response.textContent = 'Message synced. We will respond shortly.';
            }
            form.reset();
        });
    });
}

function initAdminPage() {
    if (document.body.dataset.page !== 'admin') return;
    const passInput = qs('#admin-pass');
    const loginBtn = qs('#admin-login');
    const response = qs('#admin-response');
    const logsContainer = qs('.logs');
    const logBody = qs('#log-body');
    const refreshBtn = qs('#refresh-logs');
    const exportBtn = qs('#export-logs');

    const renderLogs = () => {
        const logs = JSON.parse(localStorage.getItem('rbhdev_logs') || '[]');
        if (!logs.length) {
            logBody.innerHTML = '<tr><td colspan="6">No telemetry captured yet.</td></tr>';
            return;
        }
        logBody.innerHTML = logs.map(log => (
            `<tr>
                <td>${log.timestamp}</td>
                <td>${log.ip} — ${log.city}, ${log.country}</td>
                <td>${log.page}</td>
                <td>${log.userAgent}</td>
                <td>${Math.round(log.sessionDuration / 1000)}</td>
                <td>${log.referrer || 'direct'}</td>
            </tr>`
        )).join('');
    };

    loginBtn.addEventListener('click', () => {
        if (passInput.value === 'RBH123') {
            response.textContent = 'Access granted.';
            logsContainer.removeAttribute('data-locked');
            renderLogs();
        } else {
            response.textContent = 'Access denied.';
            logsContainer.setAttribute('data-locked', '');
            logBody.innerHTML = '<tr><td colspan="6">Invalid passphrase.</td></tr>';
        }
    });

    refreshBtn.addEventListener('click', renderLogs);
    exportBtn.addEventListener('click', () => {
        const logs = localStorage.getItem('rbhdev_logs') || '[]';
        const blob = new Blob([logs], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'rbhdev-logs.json';
        a.click();
        URL.revokeObjectURL(url);
    });
}

function init() {
    initNav();
    updateYear();
    heroParallax();
    revealOnScroll();
    handleForms();
    initAdminPage();
}

document.addEventListener('DOMContentLoaded', init);
