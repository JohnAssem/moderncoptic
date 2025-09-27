const customSelects = document.querySelectorAll('.custom-select');

customSelects.forEach(customSelect => {
    const button = customSelect.children[0];
    const ul = customSelect.children[1];

    // Disable enhance font
    if (button.id == 'enhanceFont') {
        return;
    }

    button.addEventListener('click', () => {
        ul.classList.toggle('hidden');
    });

    Array.from(ul.children).forEach(li => {
        li.addEventListener('click', () => {
            Array.from(ul.children).forEach(li => li.classList.remove('selected'));
            li.classList.add('selected');

            button.value = li.children[0].textContent.replaceAll(' ', '-').toLowerCase();
            button.children[0].textContent = li.children[0].textContent;
            ul.classList.add('hidden');

            if (button.id == 'enhanceFont') {
                changeFont();
            }

            if (button.id == 'inputFont' || button.id == 'outputFont') {
                changeConvertionFont();
            }
        });

    });

    document.addEventListener('click', (e) => {
        if (!customSelect.contains(e.target)) {
            ul.classList.add('hidden');
        }
    });
});




function isDesktop() {
    const ua = navigator.userAgent.toLowerCase();
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // Detect mobile or tablet
    if (/mobile|android|iphone|ipod|tablet|ipad/i.test(ua)) return false;
    if (isTouch && window.innerWidth <= 1024) return false;

    return true;
}

if (!isDesktop()) {
    // If not desktop, block the site
    document.write(`
        <style>
          body { display:flex; justify-content:center; align-items:center;
                 height:100vh; text-align:center; font-family:sans-serif; }
        </style>
        <h1>🚫 This site works only on PC</h1>
        <p>Please visit on a desktop computer.</p>
      `);
    document.body.style.display = "none"; // hide your original page
}