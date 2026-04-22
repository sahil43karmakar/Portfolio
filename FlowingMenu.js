/**
 * FlowingMenu.js — Overlay nav with edge-aware marquee + floating cursor image
 */

const MENU_ITEMS = [
    { link: '#about', text: 'About Me', sub: 'Who I am', image: 'https://ui-avatars.com/api/?name=SK&background=4ade80&color=120F17&size=200&bold=true', color: '#4ade80' },
    { link: '#skills', text: 'Skills', sub: 'MERN & More', image: 'https://ui-avatars.com/api/?name=TS&background=60a5fa&color=120F17&size=200&bold=true', color: '#60a5fa' },
    { link: '#projects', text: 'Projects', sub: 'What I built', image: 'https://ui-avatars.com/api/?name=SK&background=a78bfa&color=120F17&size=200&bold=true', color: '#a78bfa' },
    { link: 'resume.pdf', text: 'Resume', sub: 'Download CV', image: 'https://ui-avatars.com/api/?name=CV&background=f9a8d4&color=120F17&size=200&bold=true', color: '#f9a8d4', external: true },
    { link: '#contact', text: 'Contact', sub: "Let's talk", image: 'https://ui-avatars.com/api/?name=SK&background=fcd34d&color=120F17&size=200&bold=true', color: '#fcd34d' },
];

const SPEED = 14;
const REPS = 6;
const EASE = { duration: 0.6, ease: 'expo.inOut' };

const distSq = (x, y, x2, y2) => (x - x2) ** 2 + (y - y2) ** 2;
function closestEdge(mx, my, w, h) {
    return distSq(mx, my, w / 2, 0) < distSq(mx, my, w / 2, h) ? 'top' : 'bottom';
}

// ── Floating image ───────────────────────────────────
const floatImg = document.getElementById('navFloatImg');
const overlay = document.getElementById('navOverlay');
let fltX = 0, fltY = 0, fltTX = window.innerWidth / 2, fltTY = window.innerHeight / 2;

overlay && overlay.addEventListener('mousemove', e => {
    fltTX = e.clientX; fltTY = e.clientY;
});
(function animFloat() {
    fltX += (fltTX - fltX) * 0.07;
    fltY += (fltTY - fltY) * 0.07;
    if (floatImg) floatImg.style.transform = `translate(${fltX - 80}px, ${fltY - 80}px)`;
    requestAnimationFrame(animFloat);
})();

// ── Build item ───────────────────────────────────────
function buildMenuItem({ link, text, sub, image, color, external }) {
    const item = document.createElement('div');
    item.className = 'menu__item';

    const a = document.createElement('a');
    a.className = 'menu__item-link';
    a.href = link;
    if (external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }

    // Split text into letters for pop animation
    const lettersWrap = document.createElement('span');
    lettersWrap.className = 'item-letters';
    [...text].forEach(ch => {
        const s = document.createElement('span');
        s.className = 'item-letter';
        s.textContent = ch === ' ' ? '\u00a0' : ch;
        lettersWrap.appendChild(s);
    });

    const subEl = document.createElement('span');
    subEl.className = 'item-sub';
    subEl.textContent = sub;

    const arrow = document.createElement('span');
    arrow.className = 'item-arrow';
    arrow.textContent = '↗';

    a.append(lettersWrap, subEl, arrow);
    item.appendChild(a);

    // Marquee
    const marquee = document.createElement('div');
    marquee.className = 'marquee';
    const innerWrap = document.createElement('div');
    innerWrap.className = 'marquee__inner-wrap';
    const inner = document.createElement('div');
    inner.className = 'marquee__inner';

    for (let i = 0; i < REPS; i++) {
        const part = document.createElement('div');
        part.className = 'marquee__part';
        const s = document.createElement('span'); s.textContent = text;
        const img = document.createElement('div');
        img.className = 'marquee__img';
        img.style.backgroundImage = `url(${image})`;
        part.append(s, img);
        inner.appendChild(part);
    }
    innerWrap.appendChild(inner); marquee.appendChild(innerWrap); item.appendChild(marquee);

    // Marquee scroll
    let anim = null;
    function startScroll() {
        const part = inner.querySelector('.marquee__part');
        if (!part || part.offsetWidth === 0) return;
        const w = part.offsetWidth + 32;
        if (anim) anim.kill();
        anim = gsap.to(inner, { x: -w, duration: SPEED, ease: 'none', repeat: -1 });
    }
    requestAnimationFrame(() => requestAnimationFrame(startScroll));
    window.addEventListener('resize', startScroll);

    // Edge hover
    function getEdge(ev) {
        const r = item.getBoundingClientRect();
        return closestEdge(ev.clientX - r.left, ev.clientY - r.top, r.width, r.height);
    }

    // Letter pop on hover
    const letters = lettersWrap.querySelectorAll('.item-letter');
    a.addEventListener('mouseenter', ev => {
        const e = getEdge(ev);
        gsap.timeline({ defaults: EASE })
            .set(marquee, { y: e === 'top' ? '-101%' : '101%' }, 0)
            .set(innerWrap, { y: e === 'top' ? '101%' : '-101%' }, 0)
            .to([marquee, innerWrap], { y: '0%' }, 0);
        // Letter pop stagger
        gsap.fromTo(letters, { y: 0, scale: 1 }, { y: -8, scale: 1.1, stagger: 0.03, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' });
        // Floating image
        if (floatImg) {
            floatImg.style.backgroundImage = `url(${image})`;
            floatImg.style.boxShadow = `0 0 40px ${color}44, 0 0 80px ${color}22`;
            floatImg.classList.add('visible');
        }
    });
    a.addEventListener('mouseleave', ev => {
        const e = getEdge(ev);
        gsap.timeline({ defaults: EASE })
            .to(marquee, { y: e === 'top' ? '-101%' : '101%' }, 0)
            .to(innerWrap, { y: e === 'top' ? '101%' : '-101%' }, 0);
        if (floatImg) floatImg.classList.remove('visible');
    });

    a.addEventListener('click', () => closeOverlay());
    return item;
}

// ── Toggle ───────────────────────────────────────────
let isOpen = false;
const toggleBtn = document.getElementById('menuToggle');
const nav = document.getElementById('flowing-menu');

function openOverlay() {
    overlay.classList.add('open');
    toggleBtn.classList.add('open');
    document.body.style.overflow = 'hidden';
    isOpen = true;
    gsap.fromTo('.menu__item', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: 'power3.out', delay: 0.3 });
}
function closeOverlay() {
    overlay.classList.remove('open');
    toggleBtn.classList.remove('open');
    document.body.style.overflow = '';
    isOpen = false;
    if (floatImg) floatImg.classList.remove('visible');
}

toggleBtn && toggleBtn.addEventListener('click', () => isOpen ? closeOverlay() : openOverlay());
document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen) closeOverlay(); });

function initFlowingMenu() {
    if (!nav) return;
    MENU_ITEMS.forEach(item => nav.appendChild(buildMenuItem(item)));
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFlowingMenu);
else initFlowingMenu();

export { };
