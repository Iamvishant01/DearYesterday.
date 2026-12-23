
/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


/* CLOSE MENU AFTER CLICKING A LINK */

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* CLOSE MENU WHEN CLICKING OUTSIDE */

document.addEventListener("click", (event) => {

    const clickedInside =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

    if (!clickedInside && navLinks.classList.contains("show")) {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


/* =====================================
   BACKGROUND MUSIC
===================================== */

const musicButton = document.getElementById("musicButton");

const musicIcon = document.getElementById("musicIcon");

const musicText = document.getElementById("musicText");

const backgroundMusic = document.getElementById("backgroundMusic");

function updateMusicButton(isPlaying, text) {
    musicButton.classList.toggle("active", isPlaying);
    musicButton.setAttribute("aria-pressed", String(isPlaying));
    musicIcon.textContent = isPlaying ? "♫" : "♪";
    musicText.textContent = text || (isPlaying ? "Music On" : "Music Off");
    musicButton.setAttribute(
        "aria-label",
        isPlaying ? "Pause background music" : "Play background music"
    );
}

async function playBackgroundMusic() {
    try {
        await backgroundMusic.play();
        updateMusicButton(true);
    } catch (error) {
        const autoplayBlocked = error.name === "NotAllowedError";
        updateMusicButton(false, autoplayBlocked ? "Tap for Music" : "Music Unavailable");

        if (!autoplayBlocked) {
            console.error("Music could not be played:", error);
        }
    }
}

musicButton.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
        await playBackgroundMusic();
        return;
    }

    backgroundMusic.pause();
    updateMusicButton(false);
});

playBackgroundMusic();
