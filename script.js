let snowInterval = null;
let isActive = false;

// ====== CREACIÓN DE COPOS ======
function createSnowflake() {
    const snow = document.createElement('div');
    snow.classList.add('snowflake');
    snow.textContent = ['❄','❅','❆'][Math.floor(Math.random()*3)];

    const duration = Math.random() * 8 + 8;
    snow.dataset.duration = duration;

    snow.style.left = Math.random() * window.innerWidth + 'px';
    snow.style.fontSize = (Math.random() * 20 + 15) + 'px';
    snow.style.animationDuration = duration + 's';

    // viento permanente según el ajuste actual
    if (currentWind === 1) snow.style.setProperty('--wind', '-150px');      // izquierda
    else if (currentWind === 2) snow.style.setProperty('--wind', '150px');  // derecha
    else if (currentWind === 3) snow.style.setProperty('--wind', (Math.random() > 0.5 ? '-200' : '200') + 'px'); // aleatorio
    else snow.style.setProperty('--wind', '0px'); // sin viento

    document.body.appendChild(snow);

    setTimeout(() => snow.remove(), duration * 1000 + 2000);
}


function startSnow() {
    if (snowInterval) return;
    snowInterval = setInterval(createSnowflake, 120);
}

function stopSnow() {
    clearInterval(snowInterval);
    snowInterval = null;
    document.querySelectorAll('.snowflake').forEach(s => s.remove());
}

// ====== BOTÓN NEVADA ======
document.getElementById('toggleStars').addEventListener('click', function() {
    isActive = !isActive;
    
    const text = this.querySelector('.text');
    text.textContent = isActive ? "Nevada ON" : "Nevada OFF";
    text.style.color = isActive ? "#a0eaff" : "#ff3366";

    if (isActive) {
        startSnow();
        startSantaTimer();
    } else {
        stopSnow();
        sleigh.classList.remove('active');
    }
});

// ====== CONTROL DE VIENTO ======
let currentWind = 0;
const windButton = document.getElementById('windButton');

function updateSnowWind() {
    document.querySelectorAll('.snowflake').forEach(snow => {
        snow.style.animation = 'none';
        void snow.offsetWidth;
        snow.style.animation = `snow ${snow.dataset.duration}s linear forwards`;

        if (currentWind === 1) snow.style.setProperty('--wind', '-150px');
        else if (currentWind === 2) snow.style.setProperty('--wind', '150px');
        else if (currentWind === 3) snow.style.setProperty('--wind', (Math.random() > 0.5 ? '-200' : '200') + 'px');
        else snow.style.setProperty('--wind', '0px');
    });
}

windButton.addEventListener('click', () => {
    currentWind = (currentWind + 1) % 4;
});


// ====== TRINEO ======
const sleigh = document.getElementById('santaSleigh');

function flySanta() {
    sleigh.style.transition = 'none';
    sleigh.style.top = '3%';       
    sleigh.style.right = '-400px';  // arranca fuera de la pantalla por la derecha
    sleigh.style.opacity = '1';

    // Lanzamos vuelo
    requestAnimationFrame(() => {
        sleigh.style.transition = 'right 60s linear'; // duración del vuelo
        sleigh.style.right = '100%';
    });

    // próximo vuelo: duración del vuelo (20s) + pausa (120s)
    const totalDelay = 20000 + 120000; // 140 segundos
    setTimeout(() => {
        if (isActive) flySanta(); // vuelve a volar si la nevada sigue activa
    }, totalDelay);
}

function startSantaTimer() {
    setTimeout(() => {
        if (isActive) flySanta();
    }, 5000);
}