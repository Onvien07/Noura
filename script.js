document.addEventListener('DOMContentLoaded', () => {
    const pages = document.querySelectorAll('.page');
    const btnEnter = document.getElementById('btnEnter');
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    let isMusicPlaying = false;

    // --- Navigation Logic ---
    function showPage(index) {
        pages.forEach((page, i) => {
            if (i === index) {
                page.classList.add('active');
            } else {
                page.classList.remove('active');
            }
        });
    }

    btnEnter.addEventListener('click', () => {
        showPage(1); // Go to Gallery
        bgMusic.play().then(() => {
            isMusicPlaying = true;
            musicToggle.querySelector('.icon').textContent = '🔊';
        });
    });

    // --- Music Logic ---
    function startMusic() {
        bgMusic.play().then(() => {
            isMusicPlaying = true;
            musicToggle.querySelector('.icon').textContent = '🔊';
        }).catch(error => {
            console.log("Audio play blocked. This is normal until first interaction.");
        });
    }

    musicToggle.addEventListener('click', () => {
        if (isMusicPlaying) {
            bgMusic.pause();
            isMusicPlaying = false;
            musicToggle.querySelector('.icon').textContent = '🔇';
        } else {
            bgMusic.play();
            isMusicPlaying = true;
            musicToggle.querySelector('.icon').textContent = '🔊';
        }
    });

    // --- Gallery Logic ---
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.getElementById('nextSlide');
    const prevBtn = document.getElementById('prevSlide');
    let currentSlide = 0;

    const btnFinal = document.getElementById('btnFinal');

    function showSlide(index) {
        if (index >= slides.length) {
            showPage(3); // Go to Page 4 (Grid)
            return;
        }
        slides[currentSlide].classList.remove('active');
        currentSlide = index;
        slides[currentSlide].classList.add('active');
    }

    nextBtn.addEventListener('click', () => {
        if (currentSlide === slides.length - 1) {
            showPage(3); // Go to Page 4 (Grid)
        } else {
            showSlide(currentSlide + 1);
        }
    });

    btnFinal.addEventListener('click', () => {
        showPage(2); // Go to Page 3 (Final Poem)
    });

    prevBtn.addEventListener('click', () => {
        if (currentSlide === 0) {
            showPage(0); // Go back to intro
        } else {
            showSlide(currentSlide - 1);
        }
    });
    // --- Floating Hearts Background ---
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 2 + 's';
        heart.style.opacity = Math.random();
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }

    setInterval(createHeart, 300);

});
