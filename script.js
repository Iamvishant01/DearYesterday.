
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
const musicFadeDuration = 2500;
let musicFadeFrame = null;

function fadeInBackgroundMusic() {
    const startedAt = performance.now();

    function updateVolume(timestamp) {
        const progress = Math.min((timestamp - startedAt) / musicFadeDuration, 1);
        backgroundMusic.volume = progress;

        if (progress < 1 && !backgroundMusic.paused) {
            musicFadeFrame = requestAnimationFrame(updateVolume);
        } else {
            musicFadeFrame = null;
        }
    }

    musicFadeFrame = requestAnimationFrame(updateVolume);
}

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
        if (musicFadeFrame !== null) {
            cancelAnimationFrame(musicFadeFrame);
            musicFadeFrame = null;
        }

        backgroundMusic.volume = 0;
        await backgroundMusic.play();
        fadeInBackgroundMusic();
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

    if (musicFadeFrame !== null) {
        cancelAnimationFrame(musicFadeFrame);
        musicFadeFrame = null;
    }

    backgroundMusic.pause();
    updateMusicButton(false);
});

playBackgroundMusic();
/* =====================================
   SECTION 02 - SCROLL REVEAL
===================================== */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

}
// Section 03
(function () {
  const section = document.querySelector('.life-story-section');
  if (!section) return;

  const data = [
    {
      eyebrow: '01 · Chronological Journey',
      title: 'Life Timeline',
      desc: 'Memories arranged chronologically from childhood to the present, tracing how every small chapter led you here.',
      items: [
        {
          meta: '2012 · AGE 10',
          title: 'First summer without training wheels',
          color: 'blue',
          img: 'https://images.unsplash.com/photo-1508873696983-2dfd5898f08b?auto=format&fit=crop&w=300&q=80'
        },
        {
          meta: '2023 · AGE 21',
          title: 'Moving into my first sunlit apartment',
          color: 'rose',
          img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80'
        }
      ]
    },
    {
      eyebrow: '02 · Editorial Feature',
      title: 'My Life Magazine',
      desc: 'Transform everyday moments into magazine-worthy spreads with bold typography and full-width photography.',
      items: [
        {
          meta: 'ISSUE 04 · SPRING',
          title: 'The season everything slowed down',
          color: 'blue',
          img: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=300&q=80'
        },
        {
          meta: 'COVER STORY · 2025',
          title: 'Chasing golden hour along the coast',
          color: 'rose',
          img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=300&q=80'
        }
      ]
    },
    {
      eyebrow: '03 · Handwritten Keepsake',
      title: 'Scrap Diary',
      desc: 'Layer polaroids, ticket stubs, washi tape, and personal notes into a tactile journal that feels truly yours.',
      items: [
        {
          meta: 'AUG 14 · NOTE',
          title: 'Late-night coffee & rain on the roof',
          color: 'blue',
          img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=300&q=80'
        },
        {
          meta: 'DEC 02 · POLAROID',
          title: 'Road trip snacks and blurred highways',
          color: 'rose',
          img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=300&q=80'
        }
      ]
    },
    {
      eyebrow: '04 · Timeless Archive',
      title: 'My Life Book',
      desc: 'Organize your years into structured chapters with classic book layouts made to be kept and revisited.',
      items: [
        {
          meta: 'CHAPTER I · ROOTS',
          title: 'Sunday mornings at the kitchen table',
          color: 'blue',
          img: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=300&q=80'
        },
        {
          meta: 'CHAPTER IV · GROWTH',
          title: 'Learning to trust the unfamiliar path',
          color: 'rose',
          img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=300&q=80'
        }
      ]
    },
    {
      eyebrow: '05 · Visual Gallery',
      title: 'Memory Wall',
      desc: 'Step back and view a curated gallery of your favorite snapshots, captions, and unforgettable days at a glance.',
      items: [
        {
          meta: 'PINNED · 2024',
          title: 'Rooftop laughter under string lights',
          color: 'blue',
          img: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=300&q=80'
        },
        {
          meta: 'PINNED · 2026',
          title: 'Quiet sunrise above the fog line',
          color: 'rose',
          img: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=300&q=80'
        }
      ]
    }
  ];

  const tabs = section.querySelectorAll('.lss-tab');
  const cards = section.querySelectorAll('.lss-card');
  const eyebrowEl = section.querySelector('#lss-eyebrow');
  const titleEl = section.querySelector('#lss-showcase-title');
  const descEl = section.querySelector('#lss-showcase-desc');
  const timelineBox = section.querySelector('#lss-timeline-box');
  const showcasePanel = section.querySelector('#lss-showcase-panel');

  function renderTimeline(items) {
    timelineBox.innerHTML = items
      .map((item, idx) => {
        const showLine = idx < items.length - 1;
        return `
          <div class="lss-timeline-item">
            <div class="lss-track">
              <span class="lss-dot ${item.color}"></span>
              ${showLine ? '<span class="lss-line"></span>' : ''}
            </div>
            <div class="lss-memory-card">
              <img class="lss-memory-img" src="${item.img}" alt="${item.title}" loading="lazy" />
              <div>
                <div class="lss-memory-meta ${item.color}">${item.meta}</div>
                <p class="lss-memory-title">${item.title}</p>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function setActive(index) {
    const entry = data[index];
    if (!entry) return;

    tabs.forEach((tab, i) => {
      const isActive = i === index;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    cards.forEach((card, i) => {
      card.classList.toggle('active', i === index);
    });

    showcasePanel.style.opacity = '0.6';
    setTimeout(() => {
      eyebrowEl.textContent = entry.eyebrow;
      titleEl.textContent = entry.title;
      descEl.textContent = entry.desc;
      renderTimeline(entry.items);
      showcasePanel.style.opacity = '1';
    }, 120);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => setActive(Number(tab.dataset.tab)));
  });

  cards.forEach((card) => {
    card.addEventListener('click', () => setActive(Number(card.dataset.tab)));
  });

  // Initial render
  renderTimeline(data[0].items);
})();
