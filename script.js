const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
}

function nextSlide() {
    if (currentSlide < slides.length - 1) {
        currentSlide++;
        showSlide(currentSlide);
    }
}

function previousSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        showSlide(currentSlide);
    }
}

function handleYes() {
    const valentineSlide = document.getElementById('valentine-slide');
    valentineSlide.innerHTML = '<h1>I love you so much Mandy,<br>my adorable valentine &lt;3</h1>';

    const slideshowContainer = document.getElementById('slideshow-container');
    const heartCount = 30; // Number of hearts

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');

        // Start hearts from the center of the container
        const startX = slideshowContainer.offsetWidth / 2;
        const startY = slideshowContainer.offsetHeight / 2;
        heart.style.left = startX + 'px';
        heart.style.top = startY + 'px';

        // Randomize trajectory using CSS custom properties
        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * 150 + 50; // Pixels
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;

        heart.style.setProperty('--x', endX + 'px');
        heart.style.setProperty('--y', endY + 'px');
        
        // Randomize animation duration and delay for a more natural effect
        heart.style.animationDuration = (Math.random() * 0.5 + 0.5) + 's';
        heart.style.animationDelay = (Math.random() * 0.2) + 's';

        slideshowContainer.appendChild(heart);

        // Remove the heart element after the animation is finished
        setTimeout(() => {
            heart.remove();
        }, 1200);
    }
}

function handleNo() {
    const valentineSlide = document.getElementById('valentine-slide');
    valentineSlide.querySelector('h1').innerText = 'Let\'s try that again...';
}

document.getElementById('slideshow-container').addEventListener('mousedown', function(e) {
    if (e.button === 0) {
        nextSlide();
    } else if (e.button === 2) {
        previousSlide();
    }
});

document.addEventListener('contextmenu', event => event.preventDefault());

// Show the first slide initially
showSlide(currentSlide);
