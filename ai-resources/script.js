// DOM elements
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav');
const backToTopButton = document.getElementById('back-to-top');
const header = document.querySelector('header');
const themeSwitcher = document.getElementById('theme-switcher');
const metaThemeColor = document.getElementById('meta-theme-color');

// Sync theme with segunakinyemi.com localStorage keys
function applyTheme(desiredTheme) {
    const isDark = desiredTheme === 'dark';
    if (isDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
    if (metaThemeColor) {
        metaThemeColor.setAttribute('content', isDark ? '#141010' : '#eeeeee');
    }
    if (themeSwitcher) {
        themeSwitcher.setAttribute('aria-pressed', String(isDark));
    }
}

function initTheme() {
    try {
        const savedTheme = localStorage.getItem('theme');
        const userSetTheme = localStorage.getItem('userSetTheme');
        if (userSetTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
            applyTheme(savedTheme);
        } else {
            applyTheme('light');
        }
    } catch (e) {
        applyTheme('light');
    }
}

initTheme();

if (themeSwitcher) {
    themeSwitcher.addEventListener('click', () => {
        const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
        try {
            localStorage.setItem('userSetTheme', 'true');
            localStorage.setItem('theme', nextTheme);
        } catch (e) {}
    });
}

window.addEventListener('storage', event => {
    if (event.key === 'theme' || event.key === 'userSetTheme') {
        initTheme();
    }
});

// Mobile menu toggle
if (hamburger) {
    hamburger.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
}

// Close mobile menu on link click
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// Internship alert accordion
const internshipTrigger = document.getElementById('internship-trigger');
const internshipAlert = document.querySelector('.internship-alert');
const internshipBody = document.getElementById('internship-body');
const internshipToggleLabel = document.getElementById('internship-toggle-label');
if (internshipTrigger && internshipAlert && internshipBody && internshipToggleLabel) {
    const internshipCount = internshipAlert.querySelectorAll('.internship-link-list > li').length;
    const collapsedLabel = `View ${internshipCount} Internship${internshipCount === 1 ? '' : 's'}`;
    internshipToggleLabel.textContent = collapsedLabel;

    internshipTrigger.addEventListener('click', () => {
        const isOpen = internshipAlert.classList.toggle('active');
        internshipAlert.classList.add('has-interacted');
        internshipBody.hidden = !isOpen;
        internshipTrigger.setAttribute('aria-expanded', String(isOpen));
        internshipToggleLabel.textContent = isOpen ? 'Hide Internships' : collapsedLabel;
    });
}

// Hero rant accordion
const rantTrigger = document.getElementById('rant-trigger');
const rantBody = document.getElementById('rant-body');
if (rantTrigger && rantBody) {
    rantTrigger.addEventListener('click', () => {
        const wrapper = rantTrigger.parentElement;
        const isActive = wrapper.classList.contains('active');
        if (isActive) {
            wrapper.classList.remove('active');
            rantBody.style.maxHeight = null;
        } else {
            wrapper.classList.add('active');
            rantBody.style.maxHeight = rantBody.scrollHeight + 'px';
        }
    });
}

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        const answer = item.querySelector('.faq-answer');
        const isActive = item.classList.contains('active');

        // Close all
        document.querySelectorAll('.faq-item').forEach(i => {
            i.classList.remove('active');
            i.querySelector('.faq-answer').style.maxHeight = null;
        });

        // Open clicked if it wasn't already open
        if (!isActive) {
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});

// General accordion (What to Learn, Who to Follow)
document.querySelectorAll('.accordion-trigger').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        const body = item.querySelector('.accordion-body');
        const isActive = item.classList.contains('active');

        // Close siblings only within same accordion-list
        const parent = item.parentElement;
        parent.querySelectorAll('.accordion-item').forEach(i => {
            i.classList.remove('active');
            i.querySelector('.accordion-body').style.maxHeight = null;
        });

        if (!isActive) {
            item.classList.add('active');
            body.style.maxHeight = body.scrollHeight + 'px';
        }
    });
});

function openAccordionFromHash() {
    const targetId = location.hash.slice(1);
    const item = targetId ? document.getElementById(targetId) : null;

    if (!item || !item.classList.contains('accordion-item')) {
        return;
    }

    const parent = item.closest('.accordion-list');
    const body = item.querySelector('.accordion-body');

    if (!parent || !body) {
        return;
    }

    parent.querySelectorAll('.accordion-item').forEach(i => {
        i.classList.remove('active');
        i.querySelector('.accordion-body').style.maxHeight = null;
    });

    item.classList.add('active');
    body.style.maxHeight = body.scrollHeight + 'px';
    item.scrollIntoView({ block: 'start' });
}

window.addEventListener('load', openAccordionFromHash);
window.addEventListener('hashchange', openAccordionFromHash);

window.addEventListener('resize', () => {
    document.querySelectorAll(
        '.hero-accordion.active .hero-accordion-body, .faq-item.active .faq-answer, .accordion-item.active .accordion-body'
    ).forEach(body => {
        body.style.maxHeight = body.scrollHeight + 'px';
    });
});

// Scroll: back to top + header shadow
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Back to top visibility
    if (backToTopButton) {
        backToTopButton.style.display = scrollY > 400 ? 'flex' : 'none';
    }

    // Header shadow on scroll
    if (header) {
        header.classList.toggle('scrolled', scrollY > 10);
    }
});

if (backToTopButton) {
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Footer year
const yearSpan = document.getElementById('current-year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
