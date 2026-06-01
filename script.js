document.addEventListener('DOMContentLoaded', function () {
    // =========================
    // FAQ Accordion
    // =========================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');

        // Initialize: hide all answers except active
        if (!item.classList.contains('active')) {
            answer.style.maxHeight = '0px';
            if (icon) icon.textContent = '+';
        } else {
            answer.style.maxHeight = answer.scrollHeight + 'px';
            if (icon) icon.textContent = '−';
        }

        questionBtn.addEventListener('click', () => {
            faqItems.forEach(i => {
                const a = i.querySelector('.faq-answer');
                const ic = i.querySelector('.faq-icon');
                if (i !== item) {
                    i.classList.remove('active');
                    a.style.maxHeight = '0px';
                    if (ic) ic.textContent = '+';
                }
            });

            // Toggle current
            item.classList.toggle('active');
            if (item.classList.contains('active')) {
                // Recalculate height dynamically to show full content
                answer.style.maxHeight = answer.scrollHeight + 'px';
                icon.textContent = '−';
            } else {
                answer.style.maxHeight = '0px';
                icon.textContent = '+';
            }
        });
    });

    // =========================
    // Footer Automatic Year
    // =========================
    const yearEl = document.querySelector('#current-year');
    if (yearEl) {
        const currentYear = new Date().getFullYear();
        yearEl.textContent = currentYear;
    }

    // =========================
    // Button Hover Effects
    // =========================
    const buttons = document.querySelectorAll('button, .btn, .nav-btn, .card-btn, .story-btn, .btn-primary');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => btn.classList.add('hover'));
        btn.addEventListener('mouseleave', () => btn.classList.remove('hover'));
    });

    // =========================
    // Smooth Scroll for Anchors
    // =========================
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});