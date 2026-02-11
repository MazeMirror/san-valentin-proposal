// Página de San Valentín - Script con botón "No" que SIEMPRE queda visible
const images = {
    initial: "images/initial-love-bear.gif",
    sad: [
        "images/sad-cat-1.gif",
        "images/sad-cat-2.gif",
        "images/sad-cat-3.gif",
        "images/sad-cat-4.gif",
        "images/sad-cat-5.gif",
        "images/sad-cat-6.gif",
        "images/sad-cat-7.gif",
        "images/sad-cat-8.gif",
        "images/sad-cat-9.gif",
        "images/sad-cat-10.gif",
        "images/sad-cat-11.gif",
        "images/sad-cat-12.gif",
        "images/sad-cat-13.gif"
    ],
    happy: "images/happy-celebration.gif"
};

const noMessages = [
    "¿Estás segura? 🥺",
    "No puedes decirle que no al amor de tu vida 💔",
    "Piénsalo mejor... 😢",
    "Mi corazón se está rompiendo 💔",
    "¿De verdad quieres hacerme esto? 😭",
    "Dale otra oportunidad al amor 💕",
    "Sé que en el fondo quieres decir que sí 🥰",
    "El botón de 'Sí' se ve muy solitario 😔",
    "¿No me quieres ni un poquito? 🥺",
    "Prometo ser el mejor San Valentín del mundo 💖"
];

let noClickCount = 0;
let usedMessages = [];

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const mainImage = document.getElementById('mainImage');
const warningMessage = document.getElementById('warningMessage');
const mainTitle = document.getElementById('mainTitle');
const buttonsContainer = document.getElementById('buttonsContainer');
const finalMessage = document.getElementById('finalMessage');
const fallingContainer = document.getElementById('fallingContainer');

function createFallingElements() {
    const elements = ['❤️', '💕', '💖', '💗', '💝', '🌸', '🌺', '🌼', '🌹'];

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const element = document.createElement('div');
            element.className = 'falling-element';
            element.textContent = elements[Math.floor(Math.random() * elements.length)];
            element.style.left = Math.random() * 100 + '%';
            element.style.fontSize = (Math.random() * 20 + 15) + 'px';
            element.style.animationDuration = (Math.random() * 5 + 5) + 's';
            element.style.animationDelay = Math.random() * 5 + 's';
            fallingContainer.appendChild(element);

            element.addEventListener('animationiteration', () => {
                element.style.left = Math.random() * 100 + '%';
            });
        }, i * 100);
    }
}

function getRandomMessage() {
    if (usedMessages.length === noMessages.length) {
        usedMessages = [];
    }

    let availableMessages = noMessages.filter(msg => !usedMessages.includes(msg));
    let randomMessage = availableMessages[Math.floor(Math.random() * availableMessages.length)];
    usedMessages.push(randomMessage);

    return randomMessage;
}

// CORREGIDO: Botón siempre dentro de viewport
function moveNoButton() {
    // 1. Guardar dimensiones del botón ANTES de cambiar position
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    // 2. Aplicar position:fixed
    noBtn.classList.add('moving');

    // 3. Obtener tamaño del viewport
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // 4. Calcular límites ABSOLUTOS
    const MARGIN = 20;
    const minLeft = MARGIN;
    const minTop = MARGIN;
    const maxLeft = vw - btnWidth - MARGIN;
    const maxTop = vh - btnHeight - MARGIN;

    // 5. Si no hay espacio, centrar
    if (maxLeft < minLeft || maxTop < minTop) {
        noBtn.style.left = Math.max(0, (vw - btnWidth) / 2) + 'px';
        noBtn.style.top = Math.max(0, (vh - btnHeight) / 2) + 'px';
        return;
    }

    // 6. Generar posición random
    let x = minLeft + Math.random() * (maxLeft - minLeft);
    let y = minTop + Math.random() * (maxTop - minTop);

    // 7. TRIPLE VALIDACIÓN EXPLÍCITA (como sugirió el usuario)
    // Verificar que X < maxVW y Y < maxVH
    if (x < 0) x = minLeft;
    if (y < 0) y = minTop;
    if (x > maxLeft) x = maxLeft;
    if (y > maxTop) y = maxTop;

    // Verificar que el botón completo esté visible
    if (x + btnWidth > vw) x = vw - btnWidth - MARGIN;
    if (y + btnHeight > vh) y = vh - btnHeight - MARGIN;

    // Última verificación de seguridad
    x = Math.max(minLeft, Math.min(x, maxLeft));
    y = Math.max(minTop, Math.min(y, maxTop));

    // 8. Aplicar posición GARANTIZADA
    noBtn.style.left = Math.floor(x) + 'px';
    noBtn.style.top = Math.floor(y) + 'px';
}

function changeSadImage() {
    const randomIndex = Math.floor(Math.random() * images.sad.length);
    mainImage.src = images.sad[randomIndex];
}

noBtn.addEventListener('click', () => {
    noClickCount++;
    warningMessage.textContent = getRandomMessage();
    changeSadImage();
    moveNoButton();

    // Limitar el crecimiento del botón "Sí" a máximo 8 clicks
    const maxClicks = 8;
    const clicksToScale = Math.min(noClickCount, maxClicks);
    const currentScale = 1 + (clicksToScale * 0.1);
    yesBtn.style.transform = `scale(${currentScale})`;
});

yesBtn.addEventListener('click', () => {
    mainImage.src = images.happy;
    mainTitle.style.display = 'none';
    warningMessage.style.display = 'none';
    buttonsContainer.style.display = 'none';
    finalMessage.classList.add('show');

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'falling-element';
            heart.textContent = '💖';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
            fallingContainer.appendChild(heart);
        }, i * 30);
    }
});

createFallingElements();
