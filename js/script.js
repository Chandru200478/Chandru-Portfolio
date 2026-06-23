const typing = document.getElementById("typing");

if (typing) {
    const words = [
        "Data Analytics",
        "Frontend Developer",
        "Dashboard Creator",
        "Python Developer",
        
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const word = words[wordIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typing.textContent = word.substring(0, charIndex);

        let speed = deleting ? 60 : 110;

        if (!deleting && charIndex === word.length) {
            speed = 1200;
            deleting = true;
        }

        if (deleting && charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}