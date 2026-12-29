

// ===============================
// CIROFC WEBSITE 2.0
// INTERACCIONES
// ===============================


// SONIDOS RETRO

let sonidosActivos = true;
let audioContext = null;

function reproducirSonido(frecuencia = 650) {

    if (!sonidosActivos) return;

    try {

        if (!audioContext) {
            audioContext = new AudioContext();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();
        const volumen = audioContext.createGain();

        oscillator.connect(volumen);
        volumen.connect(audioContext.destination);

        oscillator.type = "square";
        oscillator.frequency.value = frecuencia;

        volumen.gain.setValueAtTime(
            0.035,
            audioContext.currentTime
        );

        volumen.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + 0.08
        );

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.08);

    } catch (error) {
        console.log("Audio no disponible:", error);
    }
}


// BOTON DE SONIDO

const soundToggle = document.getElementById("soundToggle");

soundToggle.addEventListener("click", () => {

    sonidosActivos = !sonidosActivos;

    soundToggle.textContent = sonidosActivos
        ? "🔊 SONIDOS: ACTIVADOS"
        : "🔇 SONIDOS: DESACTIVADOS";

    if (sonidosActivos) {
        reproducirSonido(850);
    }

});


// SONIDOS DE NAVEGACION

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {
        reproducirSonido(550);
    });

});


// SONIDOS DE BOTONES

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("mouseenter", () => {
        reproducirSonido(350);
    });

});


// FRASES ALEATORIAS

const frases = [

    "El fútbol es un deporte de 22 jugadores y una pelota. Nosotros somos 8.",

    "CiroFC nunca pierde. Simplemente acumula experiencias.",

    "La pelota es redonda. El campo también es rectangular. Fin.",

    "Fausto: el primer capítulo de una historia inexplicable.",

    "El departamento táctico recomienda tocar la pelota.",

    "La institución no se responsabiliza por las gambetas.",

    "El entrenador está revisando los resultados. Desde 1998.",

    "CiroFC: más que un club, un problema administrativo.",

    "Por el Capi y trofeos y el debutante nuevo..."

];


const randomPhrase = document.getElementById("randomPhrase");

document.getElementById("phraseButton").addEventListener("click", () => {

    const fraseAnterior = randomPhrase.textContent;

    let nuevaFrase;

    do {
        nuevaFrase = frases[
            Math.floor(Math.random() * frases.length)
        ];
    } while (nuevaFrase === fraseAnterior);

    randomPhrase.textContent = nuevaFrase;

    reproducirSonido(750);

});


// BOTON NO TOCAR

const dangerButton = document.getElementById("dangerButton");
const dangerMessage = document.getElementById("dangerMessage");

const mensajes = [

    "TE DIJE QUE NO LO TOCARAS.",

    "La comisión directiva ha sido notificada.",

    "¿Por qué siempre hacen esto?",

    "Se ha registrado un incidente administrativo.",

    "CiroFC no se hace responsable.",

    "Error 404: sentido común no encontrado.",

    "El botón está decepcionado.",

    "Fausto ha sido informado de lo sucedido.",

    "Es en serio?",

    "Lol.",

    "AutoDestruccion en...",

    "CiroFC sera borrado si lo sigues presionando.",

    "Zorro vendra a por ti.",

    "No."

];

let clicksDanger = 0;

dangerButton.addEventListener("click", () => {

    clicksDanger++;

    const mensaje = mensajes[
        (clicksDanger - 1) % mensajes.length
    ];

    dangerMessage.textContent = mensaje;

    reproducirSonido(200 + clicksDanger * 60);

    if (clicksDanger >= 5) {
        dangerButton.textContent = "YA BASTA";
    }

});


// EASTER EGG DEL ESCUDO

const logo = document.getElementById("clubLogo");
const secretMessage = document.getElementById("secretMessage");
const closeSecret = document.getElementById("closeSecret");

let logoClicks = 0;

logo.addEventListener("click", () => {

    logoClicks++;

    reproducirSonido(logoClicks % 2 === 0 ? 900 : 450);

    if (logoClicks >= 5) {

        secretMessage.classList.add("active");

        logoClicks = 0;

    }

});

closeSecret.addEventListener("click", () => {

    secretMessage.classList.remove("active");

    reproducirSonido(500);

});


// CONSOLA

console.log(
    "%cCIROFC WEBSITE",
    "font-size:25px; color:#145B83; font-weight:bold;"
);

console.log(
    "Bienvenido al sistema administrativo de CiroFC."
);

console.log(
    "Si estás leyendo esto, probablemente estés haciendo algo que no deberías."
);
