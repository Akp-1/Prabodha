/* ==========================================================================
   Vector Classes Barhi — JavaScript Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // WhatsApp enquiry links (one place to edit the number and messages)
    const WA_NUMBER = '917717777833';
    const WA_MESSAGES = {
        admission: 'Hello, I am interested in taking admission at Vector Classes Barhi. Please share details about available courses, batches, fees, and admission process.',
        iit: 'Hello, I want to enquire about IIT-JEE Coaching Batches at Vector Classes Barhi.',
        neet: 'Hello, I want to enquire about NEET Medical Batches at Vector Classes Barhi.',
        foundation: 'Hello, I want to enquire about Foundation Batches (Class 6-10) at Vector Classes Barhi.',
        arts: 'Hello, I want to enquire about Arts Batches at Vector Classes Barhi.'
    };

    document.querySelectorAll('[data-wa]').forEach(el => {
        const text = WA_MESSAGES[el.dataset.wa] || WA_MESSAGES.admission;
        el.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}&utm_source=website`;
    });

    // Mobile menu
    const burger = document.getElementById('burger');
    const menu = document.getElementById('menu');

    const setMenu = (open) => {
        menu.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', String(open));
    };

    burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

    // Smooth scroll for in-page links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId !== '#') {
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});
