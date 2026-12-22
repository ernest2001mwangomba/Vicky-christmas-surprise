
// ============================================
// CHRISTMAS SURPRISE 2026 - MAIN JAVASCRIPT
// ============================================


// 1. RECIPIENT PERSONALIZATION

const urlParams = new URLSearchParams(window.location.search);

const recipient = urlParams.get("to") || "My beloved sister";

document.getElementById("recipient-name").textContent =
    `A Special Christmas Surprise For ${recipient}!`;


// ============================================
// 2. CHRISTMAS COUNTDOWN - TANZANIA TIME
// ============================================

const christmasDate = new Date(
    "2026-12-25T00:00:00+03:00"
).getTime();

function updateCountdown() {

    const now = Date.now();
    const difference = christmasDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        document.querySelector(".countdown-section h3").textContent =
            "🎄 MERRY CHRISTMAS! 🎄";

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ============================================
// 3. CHRISTMAS MUSIC
// ============================================

const music = document.getElementById("christmas-music");
const musicButton = document.getElementById("music-button");

let musicStarted = false;

async function startMusic() {

    if (!music || !music.paused) {
        return;
    }

    try {

        music.volume = 0.65;

        await music.play();

        musicStarted = true;

        musicButton.textContent =
            "⏸ Pause Christmas Music 🎵";

    } catch (error) {

        musicButton.textContent =
            "▶ Tap to Play Christmas Music 🎵";

        console.log(
            "Browser requires user interaction before playing music."
        );

    }
}


// Attempt automatic playback immediately when website loads.

startMusic();


// If automatic playback is blocked, start music on the
// recipient's first interaction with the website.

document.addEventListener("pointerdown", function (event) {

    if (event.target.closest("#music-button")) {
        return;
    }

    startMusic();

}, { once: true });

document.addEventListener("keydown", function () {

    startMusic();

}, { once: true });


// Music button controls

musicButton.addEventListener("click", async function () {

    if (music.paused) {

        await startMusic();

    } else {

        music.pause();

        musicButton.textContent =
            "▶ Play Christmas Music 🎵";

    }

});

music.addEventListener("play", function () {

    musicButton.textContent =
        "⏸ Pause Christmas Music 🎵";

});

music.addEventListener("pause", function () {

    musicButton.textContent =
        "▶ Play Christmas Music 🎵";

});


// ============================================
// 4. CHRISTMAS GIFT OPENING
// ============================================

const giftButton = document.getElementById("gift-button");
const giftBox = document.getElementById("gift-box");
const greeting = document.getElementById("greeting");

giftButton.addEventListener("click", function () {

    if (giftButton.disabled) {
        return;
    }

    // Try to start music when the gift is clicked.
    startMusic();

    // Prevent multiple clicks.
    giftButton.disabled = true;

    // Animate gift opening.
    giftBox.classList.add("opened");

    document.getElementById("gift-instruction").textContent =
        "✨ Your Christmas surprise is opening! ✨";

    // Magical effects.
    createConfetti();
    createSparkles();

    // Reveal greeting.
    setTimeout(function () {

        document.getElementById("greeting-title").textContent =
            `🎄 Merry Christmas, ${recipient}! 🎄`;

        document.getElementById("greeting-message").textContent =

            `✨🎄 Merry Christmas to My beloved sister, Victoria 🎄✨

As the lights twinkle and the year comes to a close, I find myself thinking about the greatest gift I’ve ever been given—having you as my sister. 🌟

Thank you for every quiet moment of understanding, every burst of laughter when I needed it most, and for always standing by my side no matter what life brings. You make the hard days easier and the good days unforgettable.❤️

My wish for you this Christmas is that you feel as deeply loved, cherished, and supported as you make me feel every single day. May your heart be full of peace, and may the coming year bring every blessing you deserve. 🕊️❄️
Forever grateful for you,

From your brother, Ernest 🎁💖`;
9
        greeting.classList.remove("hidden");



const photoGallery = document.getElementById("photo-gallery");

photoGallery.classList.remove("hidden");



        document.getElementById("gift-instruction").textContent =
            "🎉 SURPRISE! Your Christmas gift has been revealed! ❤️";

        greeting.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        createSparkles();

    }, 1200);

});


// ============================================
// 5. CONFETTI ANIMATION
// ============================================

function createConfetti() {

    const container =
        document.getElementById("confetti-container");

    const colors = [
        "#ffd700",
        "#ff0000",
        "#00ff88",
        "#ffffff",
        "#ff69b4"
    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.width =
            (Math.random() * 8 + 5) + "px";

        piece.style.height =
            (Math.random() * 12 + 5) + "px";

        piece.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        container.appendChild(piece);

        setTimeout(() => piece.remove(), 7000);

    }

}


// ============================================
// 6. MAGICAL SPARKLES
// ============================================

function createSparkles() {

    const container =
        document.getElementById("sparkle-container");

    const symbols = ["✨", "⭐", "🌟", "💛", "❄"];

    for (let i = 0; i < 35; i++) {

        const sparkle = document.createElement("div");

        sparkle.classList.add("sparkle");

        sparkle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        sparkle.style.left = Math.random() * 100 + "vw";

        sparkle.style.top = Math.random() * 100 + "vh";

        sparkle.style.animationDelay =
            Math.random() * 0.7 + "s";

        container.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 2500);

    }

}


// ============================================
// 7. FALLING SNOW
// ============================================

const snowContainer =
    document.getElementById("snow-container");

function createSnowflake() {

    const snowflake = document.createElement("div");

    snowflake.classList.add("snowflake");

    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";

    snowflake.style.fontSize =
        (Math.random() * 15 + 10) + "px";

    snowflake.style.opacity =
        Math.random() * 0.8 + 0.2;

    snowflake.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    snowContainer.appendChild(snowflake);

    setTimeout(() => snowflake.remove(), 11000);

}

setInterval(createSnowflake, 250);

