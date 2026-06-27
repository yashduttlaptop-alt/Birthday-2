/* ─── Sparkle Background System ─── */
function createSparkles() {
    const layer = document.getElementById('sparkleLayer');
    if (!layer) return;
    
    const count = 60;
    for (let i = 0; i < count; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${Math.random() * 100}%`;
        sparkle.style.top = `${Math.random() * 100}%`;
        sparkle.style.setProperty('--duration', `${Math.random() * 3 + 2}s`);
        sparkle.style.setProperty('--brightness', `${Math.random() * 0.6 + 0.3}`);
        sparkle.style.animationDelay = `${Math.random() * 5}s`;
        
        // Random soft colors
        const colors = [
            'rgba(255, 182, 216, 0.9)',
            'rgba(255, 255, 255, 0.8)',
            'rgba(218, 112, 214, 0.7)',
            'rgba(255, 105, 180, 0.8)',
            'rgba(192, 132, 252, 0.7)',
        ];
        sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
        sparkle.style.boxShadow = `0 0 ${Math.random() * 4 + 2}px currentColor`;
        
        layer.appendChild(sparkle);
    }
}

// Initialize sparkles on load
createSparkles();

/* ─── Heart System ─── */
let heartInterval = null;

function startHeartLoop() {
    const container = document.getElementById('balloonContainer');
    if (!container) return;
    container.innerHTML = '';

    const heartColors = [
        '#ff69b4', '#ff1493', '#da70d6',
        '#f472b6', '#ec4899', '#db2777',
    ];

    heartInterval = setInterval(() => {
        const c = document.getElementById('balloonContainer');
        if (!c || c.childElementCount > 20) return;

        const heart = document.createElement('div');
        heart.className = 'heart-shape';

        const size = Math.random() * 8 + 12;
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;

        // Spawn on left or right side of the card
        if (Math.random() > 0.5) {
            heart.style.left = `${8 + Math.random() * 15}%`;
        } else {
            heart.style.left = `${77 + Math.random() * 15}%`;
        }
        heart.style.bottom = '-40px';

        const color = heartColors[Math.floor(Math.random() * heartColors.length)];
        heart.style.background = color;
        heart.style.filter = `drop-shadow(0 0 6px ${color})`;

        const duration = Math.random() * 3 + 5;
        heart.style.animation = `floatHeart ${duration}s linear forwards`;

        c.appendChild(heart);

        setTimeout(() => {
            if (heart && heart.parentNode) heart.remove();
        }, duration * 1000);
    }, 500);
}

/* ─── Step Navigation ─── */
function nextStep(stepNumber) {
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    const target = document.getElementById(`step-${stepNumber}`);
    if (target) {
        target.classList.add('active');
    }
}

/* ─── Start the Experience ─── */
function openCurtainsAndStart() {
    // Start music on first user click (browser allows audio after interaction)
    const music = document.getElementById('bg-music');
    const btn = document.getElementById('musicToggle');
    const icon = document.getElementById('musicIcon');
    if (music && !isMusicPlaying) {
        music.play()
            .then(() => {
                isMusicPlaying = true;
                if (btn) btn.classList.add('playing');
                if (icon) icon.textContent = '⏸️';
            })
            .catch(err => console.warn("Audio blocked:", err));
    }

    setTimeout(() => {
        nextStep(2);
        startHeartLoop();
    }, 300);
}

/* ─── Turn on Fairy Lights ─── */
function turnOnLights() {
    const lightString = document.getElementById('lightString');
    if (lightString) {
        lightString.classList.add('lit');
    }
    setTimeout(() => {
        nextStep(5);
    }, 1000);
}

/* ─── Confetti Burst ─── */
function launchConfetti() {
    const container = document.getElementById('balloonContainer');
    if (!container) return;

    const confettiColors = [
        '#ff69b4', '#da70d6', '#f472b6', '#ffd700',
        '#a855f7', '#fb7185', '#c084fc', '#f9a8d4',
        '#fbbf24', '#34d399', '#60a5fa', '#fff',
    ];

    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.top = '-5%';
            confetti.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            confetti.style.setProperty('--fall-duration', `${Math.random() * 2 + 3}s`);
            confetti.style.width = `${Math.random() * 6 + 5}px`;
            confetti.style.height = `${Math.random() * 8 + 6}px`;
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            confetti.style.animationDelay = '0s';

            container.appendChild(confetti);

            setTimeout(() => {
                if (confetti && confetti.parentNode) confetti.remove();
            }, 5500);
        }, i * 40);
    }
}

/* ─── Balloon Burst ─── */
function triggerBalloons() {
    if (heartInterval) {
        clearInterval(heartInterval);
        heartInterval = null;
    }

    const container = document.getElementById('balloonContainer');
    if (!container) return;
    container.innerHTML = '';

    const balloonColors = [
        '#ff69b4', '#da70d6', '#a855f7',
        '#f472b6', '#c084fc', '#fb7185',
        '#fbbf24', '#34d399',
    ];

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const c = document.getElementById('balloonContainer');
            if (!c) return;

            const balloon = document.createElement('div');
            balloon.className = 'balloon-shape';

            const w = Math.random() * 14 + 18;
            balloon.style.width = `${w}px`;
            balloon.style.height = `${w * 1.25}px`;
            balloon.style.left = `${Math.random() * 100}%`;
            balloon.style.bottom = '-60px';

            const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
            balloon.style.background = `radial-gradient(circle at 35% 25%, ${color}dd, ${color})`;
            balloon.style.filter = `drop-shadow(0 0 8px ${color})`;

            const duration = Math.random() * 2.5 + 4;
            balloon.style.animation = `floatBalloon ${duration}s ease-out forwards`;

            c.appendChild(balloon);

            setTimeout(() => {
                if (balloon && balloon.parentNode) balloon.remove();
            }, duration * 1000);
        }, i * 120);
    }

    // Launch confetti alongside balloons
    launchConfetti();

    // Play music
    playMusic();
}

/* ─── Music ─── */
let isMusicPlaying = false;

function toggleMusic() {
    const music = document.getElementById('bg-music');
    const btn = document.getElementById('musicToggle');
    const icon = document.getElementById('musicIcon');
    if (!music) return;

    if (isMusicPlaying) {
        music.pause();
        isMusicPlaying = false;
        btn.classList.remove('playing');
        icon.textContent = '🎵';
    } else {
        music.play()
            .then(() => {
                isMusicPlaying = true;
                btn.classList.add('playing');
                icon.textContent = '⏸️';
            })
            .catch(err => console.warn("Audio blocked:", err));
    }
}

function playMusic() {
    const music = document.getElementById('bg-music');
    const btn = document.getElementById('musicToggle');
    const icon = document.getElementById('musicIcon');
    if (music && !isMusicPlaying) {
        music.play()
            .then(() => {
                isMusicPlaying = true;
                if (btn) btn.classList.add('playing');
                if (icon) icon.textContent = '⏸️';
                console.log("🎵 Music started!");
            })
            .catch(err => console.warn("Audio blocked:", err));
    }
    // Show memories after a short delay
    setTimeout(() => {
        nextStep(6);
    }, 800);
}