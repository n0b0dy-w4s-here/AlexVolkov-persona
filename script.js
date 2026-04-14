document.addEventListener('DOMContentLoaded', () => {
    // Typewriter Effect Variables
    const texts = [
        "Cybersecurity Specialist", 
        "Offensive Security Analyst", 
        "Digital Privacy Educator"
    ];
    let count = 0;
    let index = 0;
    let currentText = "";
    let letter = "";
    let isDeleting = false;

    const typewriterElement = document.getElementById("typewriter");

    // Typewriter Function
    function type() {
        if (count === texts.length) {
            count = 0;
        }
        currentText = texts[count];

        if (isDeleting) {
            letter = currentText.slice(0, --index);
        } else {
            letter = currentText.slice(0, ++index);
        }

        typewriterElement.textContent = letter;

        let typeSpeed = 100;

        if (isDeleting) {
            typeSpeed /= 2; // Delete faster
        }

        if (!isDeleting && letter.length === currentText.length) {
            typeSpeed = 2000; // Pause at the end of word
            isDeleting = true;
        } else if (isDeleting && letter.length === 0) {
            isDeleting = false;
            count++;
            typeSpeed = 500; // Pause before starting new word
        }

        setTimeout(type, typeSpeed);
    }

    // Start Typewriter
    setTimeout(type, 1000);

    // Optional: Subtle Matrix Rain Background Effect (Lightweight)
    const bg = document.getElementById('matrix-bg');
    bg.style.position = 'fixed';
    bg.style.top = '0';
    bg.style.left = '0';
    bg.style.width = '100vw';
    bg.style.height = '100vh';
    bg.style.zIndex = '-1';
    bg.style.background = 'radial-gradient(circle at center, #0a150c 0%, #050505 100%)';
});
