
const lights = document.querySelectorAll('.light');
const totalLights = lights.length;
const statusEl = document.getElementById('status');

let currentPos = 0;
let direction = 1;
let animationId = null;
let isRunning = false;
let speed = 80;

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
let oscillator = null;
let gainNode = null;

function getLightColor(distance) {
    if (distance === 0) {
        return {
            bg: '#ff0000',
            shadow: '0 0 20px #ff0000, 0 0 40px #ff0000, 0 0 60px #ff0000',
            border: '#ff6666'
        };
    } else if (distance === 1) {
        return {
            bg: '#ff3333',
            shadow: '0 0 15px #ff0000, 0 0 30px #ff0000',
            border: '#ff4444'
        };
    } else if (distance === 2) {
        return {
            bg: '#ff6666',
            shadow: '0 0 10px #ff0000, 0 0 20px #ff0000',
            border: '#ff5555'
        };
    } else if (distance === 3) {
        return {
            bg: '#ff9999',
            shadow: '0 0 5px #ff0000',
            border: '#ff7777'
        };
    } else {
        return {
            bg: '#1a0505',
            shadow: 'none',
            border: '#333'
        };
    }
}

function updateLights() {
    lights.forEach((light, index) => {
        const distance = Math.abs(index - currentPos);
        const color = getLightColor(distance);

        light.style.backgroundColor = color.bg;
        light.style.boxShadow = color.shadow;
        light.style.borderColor = color.border;
    });
}

function step() {
    updateLights();

    currentPos += direction;

    if (currentPos >= totalLights - 1) {
        direction = -1;
    } else if (currentPos <= 0) {
        direction = 1;
    }

    animationId = setTimeout(step, speed);
}

function startScanner() {
    if (isRunning) return;

    isRunning = true;
    statusEl.textContent = 'Scanner Running';
    statusEl.classList.add('active');

    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    step();
}

function stopScanner() {
    isRunning = false;
    statusEl.textContent = 'Scanner Stopped';
    statusEl.classList.remove('active');

    if (animationId) {
        clearTimeout(animationId);
        animationId = null;
    }

    lights.forEach(light => {
        light.style.backgroundColor = '#1a0505';
        light.style.boxShadow = 'none';
        light.style.borderColor = '#333';
    });

    currentPos = 0;
    direction = 1;
}

document.addEventListener('click', function initAudio() {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    document.removeEventListener('click', initAudio);
}, { once: true });
