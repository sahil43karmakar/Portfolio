import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.module.js';

// ════════════════════════════════════════════════════
//  LOADER
// ════════════════════════════════════════════════════
const loaderWrap = document.getElementById('loaderWrap');
window.addEventListener('load', () => {
    setTimeout(() => {
        loaderWrap.classList.add('hidden');
        runHeroAnimation();
    }, 900);
});

// ════════════════════════════════════════════════════
//  TYPEWRITER
// ════════════════════════════════════════════════════
const roles = ['Full Stack Developer', 'MERN Stack Engineer', 'RESTful API Builder', 'LeetCode Enthusiast', 'Open Source Contributor'];
let roleIdx = 0, charIdx = 0, deleting = false;
const typeEl = document.getElementById('typewriter');
function typeLoop() {
    const cur = roles[roleIdx];
    typeEl.textContent = deleting ? cur.slice(0, charIdx--) : cur.slice(0, charIdx++);
    let spd = deleting ? 50 : 80;
    if (!deleting && charIdx === cur.length + 1) { spd = 2000; deleting = true; }
    else if (deleting && charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; spd = 400; }
    setTimeout(typeLoop, spd);
}

// ════════════════════════════════════════════════════
//  CUSTOM CURSOR
// ════════════════════════════════════════════════════
const cursorDot = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');
let mx = 0, my = 0, fx = 0, fy = 0;
document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursorDot.style.left = mx + 'px'; cursorDot.style.top = my + 'px';
});
(function animFollow() {
    fx += (mx - fx) * 0.1; fy += (my - fy) * 0.1;
    cursorFollower.style.left = fx + 'px'; cursorFollower.style.top = fy + 'px';
    requestAnimationFrame(animFollow);
})();
document.querySelectorAll('a,.btn,.tag,.skill-group,.ach-card,.menu-toggle,.theme-toggle').forEach(el => {
    el.addEventListener('mouseenter', () => { cursorDot.classList.add('hovered'); cursorFollower.classList.add('hovered'); });
    el.addEventListener('mouseleave', () => { cursorDot.classList.remove('hovered'); cursorFollower.classList.remove('hovered'); });
});

// ════════════════════════════════════════════════════
//  DARK / LIGHT MODE TOGGLE (circle-wipe)
// ════════════════════════════════════════════════════
const themeToggle = document.getElementById('themeToggle');
let isDark = true;
themeToggle.addEventListener('click', (e) => {
    const x = e.clientX, y = e.clientY;
    const endR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    document.documentElement.style.setProperty('--toggle-x', x + 'px');
    document.documentElement.style.setProperty('--toggle-y', y + 'px');
    document.documentElement.style.setProperty('--toggle-r', endR + 'px');
    if (document.startViewTransition) {
        document.startViewTransition(() => {
            isDark = !isDark;
            document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        });
    } else {
        isDark = !isDark;
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    }
});

// ════════════════════════════════════════════════════
//  GSAP ANIMATIONS
// ════════════════════════════════════════════════════
gsap.registerPlugin(ScrollTrigger);
const heroItems = document.querySelectorAll('.anim-item');
function runHeroAnimation() {
    gsap.fromTo(heroItems, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: 'power3.out' });
    setTimeout(typeLoop, 1500);
}
const revealEls = ['.section-header', '.about-card', '.about-text', '.skill-group', '.project-details', '.project-visual', '.ach-card', '.contact-inner', '.edu-content'];
revealEls.forEach(sel => {
    gsap.utils.toArray(sel).forEach((el, i) => {
        gsap.fromTo(el, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: i * 0.05, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%' } });
    });
});

// ════════════════════════════════════════════════════
//  SCROLL REVEAL — word-by-word blur + opacity
// ════════════════════════════════════════════════════
function initScrollReveal() {
    document.querySelectorAll('[data-scroll-reveal]').forEach(el => {
        const html = el.innerHTML;
        // wrap words (not spans/tags) in .sr-word
        el.innerHTML = html.replace(/(?<=>|^)([^<]+)(?=<|$)/g, (match) => {
            return match.split(/(\s+)/).map(w => w.match(/^\s+$/) ? w : `<span class="sr-word">${w}</span>`).join('');
        });
        const words = el.querySelectorAll('.sr-word');
        gsap.fromTo(words, { opacity: 0.08, filter: 'blur(6px)' }, {
            opacity: 1, filter: 'blur(0px)', stagger: 0.04, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom-=15%', end: 'bottom center', scrub: true }
        });
        gsap.fromTo(el, { rotate: 2 }, {
            rotate: 0, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom center', scrub: true }
        });
    });
}
setTimeout(initScrollReveal, 500);

// ════════════════════════════════════════════════════
//  LOGO LOOP
// ════════════════════════════════════════════════════
const LOGOS = [
    { name: 'React', color: '#61DAFB', slug: 'react' },
    { name: 'Node.js', color: '#339933', slug: 'nodedotjs' },
    { name: 'Express', color: '#ffffff', slug: 'express' },
    { name: 'MongoDB', color: '#47A248', slug: 'mongodb' },
    { name: 'JavaScript', color: '#F7DF1E', slug: 'javascript' },
    { name: 'Python', color: '#3776AB', slug: 'python' },
    { name: 'C++', color: '#00599C', slug: 'cplusplus' },
    { name: 'MySQL', color: '#4479A1', slug: 'mysql' },
    { name: 'Firebase', color: '#FFCA28', slug: 'firebase' },
    { name: 'Git', color: '#F05032', slug: 'git' },
    { name: 'AWS', color: '#FF9900', slug: 'amazonaws', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
    { name: 'Tailwind', color: '#06B6D4', slug: 'tailwindcss' },
    { name: 'Redux', color: '#764ABC', slug: 'redux' },
    { name: 'TypeScript', color: '#3178C6', slug: 'typescript' },
];

function buildLogoItem({ name, color, slug, url }) {
    const item = document.createElement('div');
    item.className = 'logo-item';
    const cVal = color.replace('#', '');
    const imgSrc = url ? url : `https://cdn.simpleicons.org/${slug}/${cVal}`;
    item.innerHTML = `
        <div class="logo-icon" style="border-color:${color}22;background:${color}11">
            <img src="${imgSrc}" alt="${name}" style="width:22px;height:22px;object-fit:contain;"/>
        </div>
        <span class="logo-name">${name}</span>`;
    return item;
}

function initLogoLoop() {
    const track = document.getElementById('logoTrack');
    if (!track) return;
    // Duplicate for seamless loop
    [...LOGOS, ...LOGOS].forEach(l => track.appendChild(buildLogoItem(l)));
}
initLogoLoop();

// ════════════════════════════════════════════════════
//  THREE.JS PARTICLE BACKGROUND
// ════════════════════════════════════════════════════
const canvas = document.querySelector('#webgl');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 4;
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const count = 4000;
const positions = new Float32Array(count * 3), colors = new Float32Array(count * 3);
const palette = [new THREE.Color('#4ade80'), new THREE.Color('#60a5fa'), new THREE.Color('#a78bfa')];
for (let i = 0; i < count * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 18;
    positions[i + 1] = (Math.random() - 0.5) * 18;
    positions[i + 2] = (Math.random() - 0.5) * 18;
    const c = palette[Math.floor(Math.random() * palette.length)];
    colors[i] = c.r; colors[i + 1] = c.g; colors[i + 2] = c.b;
}
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
const mat = new THREE.ShaderMaterial({
    vertexShader: `attribute vec3 color;varying vec3 vColor;void main(){vColor=color;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=9.0/-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying vec3 vColor;void main(){vec2 uv=2.0*gl_PointCoord-1.0;if(dot(uv,uv)>1.0)discard;float a=(1.0-smoothstep(0.4,1.0,dot(uv,uv)))*0.85;gl_FragColor=vec4(vColor,a);}`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
});
const particles = new THREE.Points(geo, mat);
scene.add(particles);

let tRX = 0, tRY = 0, cRX = 0, cRY = 0;
document.addEventListener('mousemove', e => { tRY = (e.clientX / window.innerWidth - 0.5) * 0.6; tRX = (e.clientY / window.innerHeight - 0.5) * 0.4; });
window.addEventListener('resize', () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); });
let scrollOff = 0;
window.addEventListener('scroll', () => { scrollOff = window.scrollY; });

const clock = new THREE.Clock();
(function animate() {
    const t = clock.getElapsedTime();
    cRX += (tRX - cRX) * 0.04; cRY += (tRY - cRY) * 0.04;
    particles.rotation.x = cRX + t * 0.04;
    particles.rotation.y = cRY + t * 0.06;
    camera.position.y = -scrollOff * 0.0015;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
})();
