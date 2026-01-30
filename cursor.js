if (window.innerWidth > 768) {
    // Create cursor elements
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    document.body.appendChild(cursor);

    const cursorOuter = document.createElement('div');
    cursorOuter.className = 'cursor-outer';
    document.body.appendChild(cursorOuter);

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let outerX = 0;
    let outerY = 0;

    // Mouse move event
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth animation using requestAnimationFrame
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        outerX += (mouseX - outerX) * 0.05;
        outerY += (mouseY - outerY) * 0.05;

        cursor.style.left = cursorX - 4 + 'px';
        cursor.style.top = cursorY - 4 + 'px';
        cursorOuter.style.left = outerX - 20 + 'px';
        cursorOuter.style.top = outerY - 20 + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .glass-card, .card, .cause-card, .solution-card, .option-btn, .btn, .leadership-card, .leadership-insight');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOuter.style.transform = 'scale(1.5)';
            cursorOuter.style.borderColor = 'rgba(255, 215, 0, 0.8)';
        });

        el.addEventListener('mouseleave', () => {
            cursorOuter.style.transform = 'scale(1)';
            cursorOuter.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        });
    });
}
