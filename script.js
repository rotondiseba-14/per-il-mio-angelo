"use strict";

/* ==================================================
   PER IL MIO ANGELO ❤️
   MOTORE PREMIUM COMPLETO
================================================== */


/* ==================================================
   ELEMENTI HTML
================================================== */

const particleCanvas = document.getElementById("particleCanvas");
const particleCtx = particleCanvas.getContext("2d");

const finalCanvas = document.getElementById("finalCanvas");
const finalCtx = finalCanvas.getContext("2d");

const introScene = document.getElementById("introScene");
const introTitle = document.getElementById("introTitle");
const heartButton = document.getElementById("heartButton");
const touchMessage = document.getElementById("touchMessage");

const prepareScene = document.getElementById("prepareScene");
const lightScene = document.getElementById("lightScene");

const phraseHeartScene =
    document.getElementById("phraseHeartScene");

const phraseHeart =
    document.getElementById("phraseHeart");

const phraseGlow =
    document.getElementById("phraseGlow");

const finalScene =
    document.getElementById("finalScene");

const screenFlash =
    document.getElementById("screenFlash");

const replayButton =
    document.getElementById("replayButton");


/* ==================================================
   CONFIGURAZIONE GENERALE
================================================== */

const reducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

const timeMultiplier =
    reducedMotion ? 0.18 : 1;

const wait = (milliseconds) =>
    new Promise((resolve) => {
        setTimeout(
            resolve,
            milliseconds * timeMultiplier
        );
    });

let screenWidth = window.innerWidth;
let screenHeight = window.innerHeight;
let pixelRatio = 1;

let currentScene = introScene;
let sequenceStarted = false;


/* ==================================================
   TESTI DEL CUORE
================================================== */

const dedicationPhrases = [
    "sei bellissima",
    "sei fortissima",
    "io credo in te",
    "domani spaccherai",
    "sei uno splendore",
    "il mio angelo",
    "sei incredibile",
    "sarò sempre dalla tua parte",
    "credi in te",
    "sei luce",
    "ce la farai",
    "sono con te",
    "vai e spacca tutto",
    "respira",
    "sei capace",
    "non hai nulla da temere",
    "sono fiero di te",
    "hai tutto ciò che serve",
    "sei speciale",
    "io sarò lì",
    "fai vedere chi sei",
    "sei meravigliosa",
    "la mia piccola",
    "andrà benissimo",
    "sei il mio orgoglio",
    "domani è il tuo giorno",
    "spacca baby",
    "ti guardo e vedo forza",
    "sei più forte di quanto pensi",
    "qualunque cosa, sono con te"
];


/* ==================================================
   RIDIMENSIONAMENTO DEI CANVAS
================================================== */

function resizeCanvas(canvas, context) {
    pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width =
        screenWidth * pixelRatio;

    canvas.height =
        screenHeight * pixelRatio;

    canvas.style.width =
        `${screenWidth}px`;

    canvas.style.height =
        `${screenHeight}px`;

    context.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
    );
}

function resizeEverything() {
    screenWidth = window.innerWidth;
    screenHeight = window.innerHeight;

    resizeCanvas(
        particleCanvas,
        particleCtx
    );

    resizeCanvas(
        finalCanvas,
        finalCtx
    );

    createAmbientStars();

    if (introParticles.length > 0) {
        assignIntroHeartTargets();
    }

    if (finalAnimationRunning) {
        createFinalParticles();
    }
}

window.addEventListener(
    "resize",
    resizeEverything
);


/* ==================================================
   STELLE DI SFONDO
================================================== */

let ambientStars = [];

function createAmbientStars() {
    const amount =
        screenWidth < 600 ? 55 : 95;

    ambientStars = [];

    for (let i = 0; i < amount; i++) {
        ambientStars.push({
            x: Math.random(),
            y: Math.random(),
            radius:
                Math.random() * 1.15 + 0.25,
            alpha:
                Math.random() * 0.48 + 0.08,
            speed:
                Math.random() * 0.0015 + 0.0004,
            phase:
                Math.random() * Math.PI * 2
        });
    }
}

function drawAmbientStars(
    context,
    timestamp,
    intensity = 1
) {
    ambientStars.forEach((star) => {
        const twinkle =
            0.55 +
            Math.sin(
                timestamp * star.speed +
                star.phase
            ) * 0.45;

        const alpha =
            star.alpha *
            twinkle *
            intensity;

        const x =
            star.x * screenWidth;

        const y =
            star.y * screenHeight;

        context.beginPath();

        context.fillStyle =
            `rgba(255, 175, 215, ${alpha})`;

        context.shadowColor =
            `rgba(255, 77, 157, ${alpha})`;

        context.shadowBlur =
            star.radius * 5;

        context.arc(
            x,
            y,
            star.radius,
            0,
            Math.PI * 2
        );

        context.fill();

        context.shadowBlur = 0;
    });
}


/* ==================================================
   CUORE INIZIALE DI PARTICELLE
================================================== */

let introParticles = [];

let introAnimationRunning = false;
let introAnimationFrame = null;

let introState = "forming";
let introStartTime = 0;

function getIntroHeartCenter() {
    return {
        x: screenWidth / 2,
        y:
            screenWidth < 600
                ? screenHeight * 0.42
                : screenHeight * 0.44
    };
}

function getHeartPoint(
    angle,
    scaleMultiplier = 1
) {
    const x =
        16 *
        Math.pow(
            Math.sin(angle),
            3
        );

    const y =
        13 * Math.cos(angle) -
        5 * Math.cos(2 * angle) -
        2 * Math.cos(3 * angle) -
        Math.cos(4 * angle);

    const desiredWidth =
        Math.min(
            screenWidth * 0.72,
            screenHeight * 0.67
        );

    const scale =
        (desiredWidth / 32) *
        scaleMultiplier;

    const center =
        getIntroHeartCenter();

    return {
        x:
            center.x +
            x * scale,

        y:
            center.y -
            y * scale
    };
}

class IntroParticle {
    constructor(index, total) {
        this.index = index;
        this.total = total;

        this.x =
            Math.random() * screenWidth;

        this.y =
            Math.random() * screenHeight;

        this.baseTargetX = this.x;
        this.baseTargetY = this.y;

        this.vx = 0;
        this.vy = 0;

        this.radius =
            Math.random() * 1.65 + 0.35;

        this.baseAlpha =
            Math.random() * 0.65 + 0.3;

        this.alpha = 0;

        this.delay =
            Math.random() * 950;

        this.phase =
            Math.random() * Math.PI * 2;

        this.sparkleSpeed =
            Math.random() * 0.004 + 0.002;

        this.colorType =
            Math.random();

        this.explosionPower =
            Math.random() * 9 + 5;
    }

    update(timestamp) {
        if (introState === "exploding") {
            this.x += this.vx;
            this.y += this.vy;

            this.vx *= 0.988;
            this.vy *= 0.988;

            this.alpha *= 0.968;
            this.radius *= 0.997;

            return;
        }

        const elapsed =
            timestamp - introStartTime;

        if (elapsed < this.delay) {
            return;
        }

        const center =
            getIntroHeartCenter();

        let pulse = 1;

        if (introState === "formed") {
            pulse =
                1 +
                Math.sin(
                    timestamp * 0.0028
                ) * 0.018;
        }

        const targetX =
            center.x +
            (
                this.baseTargetX -
                center.x
            ) * pulse;

        const targetY =
            center.y +
            (
                this.baseTargetY -
                center.y
            ) * pulse;

        const easing =
            introState === "formed"
                ? 0.075
                : 0.032;

        this.x +=
            (targetX - this.x) *
            easing;

        this.y +=
            (targetY - this.y) *
            easing;

        this.alpha = Math.min(
            this.baseAlpha,
            this.alpha + 0.016
        );
    }

    draw(timestamp) {
        if (this.alpha <= 0.01) {
            return;
        }

        const sparkle =
            0.7 +
            Math.sin(
                timestamp *
                this.sparkleSpeed +
                this.phase
            ) * 0.3;

        const alpha =
            this.alpha *
            sparkle;

        let color;

        if (this.colorType < 0.68) {
            color =
                `rgba(255, 65, 151, ${alpha})`;
        } else if (
            this.colorType < 0.92
        ) {
            color =
                `rgba(255, 126, 187, ${alpha})`;
        } else {
            color =
                `rgba(255, 224, 239, ${alpha})`;
        }

        particleCtx.beginPath();

        particleCtx.fillStyle = color;

        particleCtx.shadowColor =
            `rgba(255, 63, 151, ${alpha})`;

        particleCtx.shadowBlur =
            this.radius * 6;

        particleCtx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        particleCtx.fill();

        particleCtx.shadowBlur = 0;
    }
}

function createIntroParticles() {
    introParticles = [];

const amount =
    screenWidth < 600
        ? 560
        : 1200;

    for (let i = 0; i < amount; i++) {
        introParticles.push(
            new IntroParticle(
                i,
                amount
            )
        );
    }

    assignIntroHeartTargets();
}

function assignIntroHeartTargets() {
    introParticles.forEach(
        (particle, index) => {
            const angle =
                (
                    index /
                    introParticles.length
                ) *
                Math.PI *
                2;

            const heartPoint =
                getHeartPoint(angle);

            const thickness =
                (
                    Math.random() -
                    0.5
                ) *
                (
                    screenWidth < 600
                        ? 12
                        : 18
                );

            particle.baseTargetX =
                heartPoint.x +
                Math.cos(angle) *
                thickness;

            particle.baseTargetY =
                heartPoint.y +
                Math.sin(angle) *
                thickness;
        }
    );
}

function animateIntro(timestamp) {
    if (!introAnimationRunning) {
        return;
    }

    particleCtx.clearRect(
        0,
        0,
        screenWidth,
        screenHeight
    );

    drawAmbientStars(
        particleCtx,
        timestamp,
        0.7
    );

    introParticles.forEach(
        (particle) => {
            particle.update(timestamp);
            particle.draw(timestamp);
        }
    );

    introAnimationFrame =
        requestAnimationFrame(
            animateIntro
        );
}

function startIntroAnimation() {
    introState = "forming";

    introStartTime =
        performance.now();

    createIntroParticles();

    introAnimationRunning = true;

    particleCanvas.style.opacity = "1";
    particleCanvas.style.transition =
        "opacity 0.9s ease";

    requestAnimationFrame(
        animateIntro
    );

    setTimeout(() => {
        introState = "formed";
    }, 2700 * timeMultiplier);

    setTimeout(() => {
        introTitle.classList.add(
            "visible"
        );
    }, 3350 * timeMultiplier);

    setTimeout(() => {
        heartButton.classList.add(
            "visible"
        );

        touchMessage.classList.add(
            "visible"
        );
    }, 4250 * timeMultiplier);
}


/* ==================================================
   ESPLOSIONE DEL CUORE INIZIALE
================================================== */

function explodeIntroHeart() {
    introState = "exploding";

    const center =
        getIntroHeartCenter();

    introParticles.forEach(
        (particle) => {
            const angle =
                Math.atan2(
                    particle.y -
                    center.y,

                    particle.x -
                    center.x
                );

            const variation =
                (
                    Math.random() -
                    0.5
                ) *
                0.85;

            const finalAngle =
                angle + variation;

            const speed =
                particle.explosionPower;

            particle.vx =
                Math.cos(finalAngle) *
                speed;

            particle.vy =
                Math.sin(finalAngle) *
                speed;

            particle.vx +=
                (
                    Math.random() -
                    0.5
                ) * 2.6;

            particle.vy +=
                (
                    Math.random() -
                    0.5
                ) * 2.6;

            particle.radius +=
                Math.random() * 1.5;
        }
    );

    setTimeout(() => {
        particleCanvas.style.opacity =
            "0";
    }, 520 * timeMultiplier);

    setTimeout(() => {
        introAnimationRunning = false;

        if (introAnimationFrame) {
            cancelAnimationFrame(
                introAnimationFrame
            );
        }

        particleCtx.clearRect(
            0,
            0,
            screenWidth,
            screenHeight
        );
    }, 1250 * timeMultiplier);
}


/* ==================================================
   GESTIONE DELLE SCENE
================================================== */

async function changeScene(nextScene) {
    if (currentScene === nextScene) {
        return;
    }

    if (currentScene) {
        currentScene.classList.add(
            "exiting"
        );

        await wait(620);

        currentScene.classList.remove(
            "active",
            "exiting"
        );
    }

    nextScene.classList.add("active");

    currentScene = nextScene;

    await wait(80);
}

function activateScreenFlash() {
    screenFlash.classList.remove(
        "flash"
    );

    void screenFlash.offsetWidth;

    screenFlash.classList.add(
        "flash"
    );

    setTimeout(() => {
        screenFlash.classList.remove(
            "flash"
        );
    }, 850 * timeMultiplier);
}


/* ==================================================
   CUORE COMPOSTO DALLE FRASI
================================================== */

let phraseElements = [];

function getPhraseHeartPosition(
    angle,
    ringScale
) {
    const x =
        16 *
        Math.pow(
            Math.sin(angle),
            3
        );

    const y =
        13 * Math.cos(angle) -
        5 * Math.cos(2 * angle) -
        2 * Math.cos(3 * angle) -
        Math.cos(4 * angle);

    const normalizedX = x / 17;
    const normalizedY = y / 17;

    return {
        left:
            50 +
            normalizedX *
            38 *
            ringScale,

        top:
            48 -
            normalizedY *
            38 *
            ringScale
    };
}

function buildPhraseHeart() {
    phraseHeart.innerHTML = "";
    phraseElements = [];

    const phrasesPerRing =
        screenWidth < 600
            ? 20
            : 27;

    const rings = [
        0.58,
        0.78,
        1
    ];

    let phraseIndex = 0;

    rings.forEach(
        (ringScale, ringIndex) => {
            for (
                let i = 0;
                i < phrasesPerRing;
                i++
            ) {
                const phrase =
                    document.createElement(
                        "span"
                    );

                phrase.className =
                    "phrase";

                phrase.textContent =
                    dedicationPhrases[
                        phraseIndex %
                        dedicationPhrases.length
                    ];

                const angle =
                    (
                        i /
                        phrasesPerRing
                    ) *
                    Math.PI *
                    2 +
                    ringIndex * 0.055;

                const target =
                    getPhraseHeartPosition(
                        angle,
                        ringScale
                    );

                const initialLeft =
                    7 +
                    Math.random() * 86;

                const initialTop =
                    8 +
                    Math.random() * 84;

                phrase.style.left =
                    `${initialLeft}%`;

                phrase.style.top =
                    `${initialTop}%`;

                phrase.dataset.targetLeft =
                    target.left;

                phrase.dataset.targetTop =
                    target.top;

                if (
                    phraseIndex % 8 === 0
                ) {
                    phrase.classList.add(
                        "highlight"
                    );
                }

                phraseHeart.appendChild(
                    phrase
                );

                phraseElements.push(
                    phrase
                );

                phraseIndex++;
            }
        }
    );
}

async function runPhraseHeartAnimation() {
    buildPhraseHeart();

    phraseGlow.classList.remove(
        "visible"
    );

    phraseHeart.classList.remove(
        "pulsing"
    );

    await wait(180);

    phraseElements.forEach(
        (phrase, index) => {
            setTimeout(() => {
                phrase.classList.add(
                    "visible"
                );
            }, index * 22 * timeMultiplier);
        }
    );

    await wait(1850);

    phraseElements.forEach(
        (phrase, index) => {
            setTimeout(() => {
                phrase.style.left =
                    `${phrase.dataset.targetLeft}%`;

                phrase.style.top =
                    `${phrase.dataset.targetTop}%`;

                phrase.classList.add(
                    "forming"
                );
            }, index * 9 * timeMultiplier);
        }
    );

    await wait(3450);

    phraseGlow.classList.add(
        "visible"
    );

    phraseHeart.classList.add(
        "pulsing"
    );

    await wait(4100);

    phraseHeart.classList.remove(
        "pulsing"
    );

    phraseGlow.classList.remove(
        "visible"
    );

    phraseElements.forEach(
        (phrase, index) => {
            setTimeout(() => {
                phrase.style.transition =
                    [
                        "opacity 1s ease",
                        "transform 1.15s ease",
                        "filter 1s ease"
                    ].join(", ");

                phrase.style.opacity = "0";

                phrase.style.transform =
                    [
                        "translate(-50%, -50%)",
                        "scale(1.45)"
                    ].join(" ");

                phrase.style.filter =
                    "blur(4px)";
            }, index * 5 * timeMultiplier);
        }
    );

    await wait(1450);

    await showFinalScene();
}


/* ==================================================
   PARTICELLE DELLA SCENA FINALE
================================================== */

let finalSparkles = [];
let floatingHearts = [];

let finalAnimationRunning = false;
let finalAnimationFrame = null;

class FinalSparkle {
    constructor() {
        this.reset(true);
    }

    reset(initial = false) {
        this.x =
            Math.random() * screenWidth;

        this.y =
            initial
                ? Math.random() *
                  screenHeight
                : screenHeight +
                  Math.random() * 80;

        this.radius =
            Math.random() * 1.5 + 0.3;

        this.speed =
            Math.random() * 0.35 + 0.08;

        this.drift =
            (
                Math.random() -
                0.5
            ) * 0.16;

        this.alpha =
            Math.random() * 0.55 + 0.15;

        this.phase =
            Math.random() * Math.PI * 2;
    }

    update(timestamp) {
        this.y -= this.speed;
        this.x += this.drift;

        if (
            this.y < -15 ||
            this.x < -20 ||
            this.x > screenWidth + 20
        ) {
            this.reset();
        }

        this.currentAlpha =
            this.alpha *
            (
                0.62 +
                Math.sin(
                    timestamp * 0.003 +
                    this.phase
                ) * 0.38
            );
    }

    draw() {
        finalCtx.beginPath();

        finalCtx.fillStyle =
            `rgba(255, 95, 169, ${this.currentAlpha})`;

        finalCtx.shadowColor =
            `rgba(255, 58, 150, ${this.currentAlpha})`;

        finalCtx.shadowBlur =
            this.radius * 7;

        finalCtx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        finalCtx.fill();

        finalCtx.shadowBlur = 0;
    }
}

class FloatingHeart {
    constructor() {
        this.reset(true);
    }

    reset(initial = false) {
        this.x =
            Math.random() * screenWidth;

        this.y =
            initial
                ? Math.random() *
                  screenHeight
                : screenHeight +
                  Math.random() * 100;

        this.size =
            Math.random() * 9 + 7;

        this.speed =
            Math.random() * 0.22 + 0.08;

        this.drift =
            (
                Math.random() -
                0.5
            ) * 0.2;

        this.alpha =
            Math.random() * 0.25 + 0.08;

        this.phase =
            Math.random() * Math.PI * 2;
    }

    update(timestamp) {
        this.y -= this.speed;

        this.x +=
            this.drift +
            Math.sin(
                timestamp * 0.001 +
                this.phase
            ) * 0.04;

        if (this.y < -40) {
            this.reset();
        }
    }

    draw() {
        drawHeartOutline(
            finalCtx,
            this.x,
            this.y,
            this.size,
            this.alpha
        );
    }
}

function drawHeartOutline(
    context,
    x,
    y,
    size,
    alpha
) {
    context.save();

    context.translate(x, y);

    context.scale(
        size / 30,
        size / 30
    );

    context.beginPath();

    context.moveTo(0, 8);

    context.bezierCurveTo(
        -18,
        -5,
        -18,
        -22,
        0,
        -13
    );

    context.bezierCurveTo(
        18,
        -22,
        18,
        -5,
        0,
        8
    );

    context.strokeStyle =
        `rgba(255, 100, 174, ${alpha})`;

    context.lineWidth = 2;

    context.shadowColor =
        `rgba(255, 60, 151, ${alpha})`;

    context.shadowBlur = 8;

    context.stroke();

    context.restore();
}

function createFinalParticles() {
const sparkleAmount =
    screenWidth < 600
        ? 90
        : 210;

    const heartAmount =
        screenWidth < 600
            ? 7
            : 13;

    finalSparkles = [];

    floatingHearts = [];

    for (
        let i = 0;
        i < sparkleAmount;
        i++
    ) {
        finalSparkles.push(
            new FinalSparkle()
        );
    }

    for (
        let i = 0;
        i < heartAmount;
        i++
    ) {
        floatingHearts.push(
            new FloatingHeart()
        );
    }
}

function animateFinal(timestamp) {
    if (!finalAnimationRunning) {
        return;
    }

    finalCtx.clearRect(
        0,
        0,
        screenWidth,
        screenHeight
    );

    drawAmbientStars(
        finalCtx,
        timestamp,
        1.1
    );

    finalSparkles.forEach(
        (sparkle) => {
            sparkle.update(timestamp);
            sparkle.draw();
        }
    );

    floatingHearts.forEach(
        (heart) => {
            heart.update(timestamp);
            heart.draw();
        }
    );

    finalAnimationFrame =
        requestAnimationFrame(
            animateFinal
        );
}

function startFinalAnimation() {
    createFinalParticles();

    finalAnimationRunning = true;

    finalCanvas.classList.add(
        "visible"
    );

    finalAnimationFrame =
        requestAnimationFrame(
            animateFinal
        );
}


/* ==================================================
   SEQUENZA FINALE
================================================== */

async function showFinalScene() {
    await changeScene(finalScene);

    startFinalAnimation();

    await wait(5650);

    finalScene.classList.add(
        "showSentence"
    );

    await wait(3600);

    replayButton.classList.add(
        "visible"
    );
}


/* ==================================================
   SEQUENZA COMPLETA DOPO IL TOCCO
================================================== */

async function startMainSequence() {
    if (sequenceStarted) {
        return;
    }

    sequenceStarted = true;

    heartButton.disabled = true;

    introTitle.classList.remove(
        "visible"
    );

    heartButton.classList.remove(
        "visible"
    );

    touchMessage.classList.remove(
        "visible"
    );

    explodeIntroHeart();

    await wait(720);

    await changeScene(prepareScene);

    await wait(2250);

    activateScreenFlash();

    await wait(260);

    await changeScene(lightScene);

    await wait(3250);

    await changeScene(
        phraseHeartScene
    );

    runPhraseHeartAnimation();
}


/* ==================================================
   EVENTI
================================================== */

heartButton.addEventListener(
    "click",
    startMainSequence,
    { once: true }
);

replayButton.addEventListener(
    "click",
    () => {
        window.location.reload();
    }
);


/* ==================================================
   AVVIO DEL PROGETTO
================================================== */

function initializeProject() {
    resizeEverything();

    currentScene = introScene;

    introScene.classList.add(
        "active"
    );

    startIntroAnimation();
}

window.addEventListener(
    "load",
    initializeProject
);