/* =====================================================================
   LAZY PHOTOSHOP — script.js
   LivingBots.io | Teacher-friendly Photopea/Photoshop lesson page
   ===================================================================== */

/* ---- Gallery Images ----
   To add more lions: push objects into this array in the same format.
   Images are duplicated automatically for the seamless carousel loop. */
const LION_IMAGES = [
  { url: "https://cdn.prod.website-files.com/64aa957da446d8dc44869f81/686701afdf6b84881b0ef361_Lion_2%20Small.jpeg", alt: "Lazy Lion 2" },
  { url: "https://cdn.prod.website-files.com/64aa957da446d8dc44869f81/686701afc555814a84f26f1b_Lion_3%20Small.jpeg", alt: "Lazy Lion 3" },
  { url: "https://cdn.prod.website-files.com/64aa957da446d8dc44869f81/686701af921fd18bb3893c0e_Lion_4%20Small.jpeg", alt: "Lazy Lion 4" },
  { url: "https://cdn.prod.website-files.com/64aa957da446d8dc44869f81/686701afffba184463c16c73_Lion_5%20Small.jpeg", alt: "Lazy Lion 5" },
  { url: "https://cdn.prod.website-files.com/64aa957da446d8dc44869f81/686701af84f6ffccb9e2abf4_Lion_6%20Small.jpeg", alt: "Lazy Lion 6" },
  { url: "https://cdn.prod.website-files.com/64aa957da446d8dc44869f81/686701afb13c4ecb73371c70_Lion_7%20Small.jpeg", alt: "Lazy Lion 7" },
  { url: "https://cdn.prod.website-files.com/64aa957da446d8dc44869f81/686701af7b645d52306a577e_Lion_8%20Small.jpeg", alt: "Lazy Lion 8" },
  { url: "https://cdn.prod.website-files.com/64aa957da446d8dc44869f81/686701afefea9b9ab107df1e_Lion_9%20Small.jpeg", alt: "Lazy Lion 9" }
];

/* ---- Item width used by both JS carousel setup and CSS scroll distance ---- */
const CAROUSEL_ITEM_WIDTH = 260; // px (240 image + 10 margin each side)

/* ===========================================================
   TUTORIAL VIDEOS
   Toggle the video panel under each mission step open/closed.
   To add a real video: edit the iframe src in index.html.
   =========================================================== */
function toggleVideo(id) {
  const el = document.getElementById(id);
  el.closest('details').classList.toggle('show-video');
}

/* ===========================================================
   TOAST NOTIFICATION
   Shows a temporary message that slides in from the top-right.
   =========================================================== */
function showPopup(message) {
  const popup = document.createElement('div');
  popup.className = 'popup';
  popup.textContent = message;
  document.body.appendChild(popup);

  // Trigger CSS transition after a frame
  requestAnimationFrame(() => popup.classList.add('show'));

  setTimeout(() => {
    popup.classList.remove('show');
    setTimeout(() => popup.remove(), 500);
  }, 2500);
}

/* ===========================================================
   DOWNLOAD POPUP
   Opens a modal with the lion image and a download button.
   =========================================================== */
function showDownloadPopup() {
  // Prevent duplicate popups
  if (document.querySelector('.download-popup')) return;

  const popup = document.createElement('div');
  popup.className = 'download-popup';
  popup.setAttribute('role', 'dialog');
  popup.setAttribute('aria-modal', 'true');
  popup.setAttribute('aria-label', 'Download Lazy Lion Asset');

  popup.innerHTML = `
    <button class="close-button" aria-label="Close download popup">✕</button>
    <div class="image-wrapper">
      <img
        src="https://raw2.seadn.io/ethereum/0x8943c7bac1914c9a7aba750bf2b6b09fd21037e0/6122557929ba8a7d9a6a17e6e632a63c.jpeg"
        alt="Lazy Lion"
      />
    </div>
    <div class="download-buttons">
      <button aria-label="Download JPEG file">.JPEG</button>
    </div>
    <div class="download-explanation">
      <small>
        ** This image and IP are owned by Mr. Livingston, verified via NFT ownership,
        granting educational use rights. IP protects original creative works legally. **
      </small>
    </div>
  `;

  document.body.appendChild(popup);

  // Wire up the close button
  popup.querySelector('.close-button').addEventListener('click', closeDownloadPopup);

  // Wire up the download button
  popup.querySelector('.download-buttons button').addEventListener('click', () => {
    window.location.href =
      'https://raw2.seadn.io/ethereum/0x8943c7bac1914c9a7aba750bf2b6b09fd21037e0/6122557929ba8a7d9a6a17e6e632a63c.jpeg';
    closeDownloadPopup();
  });

  // Trigger CSS transition
  requestAnimationFrame(() => popup.classList.add('show'));
}

function closeDownloadPopup() {
  const popup = document.querySelector('.download-popup');
  if (!popup) return;
  popup.classList.remove('show');
  setTimeout(() => popup.remove(), 500);
}

/* ===========================================================
   PROGRESS BAR & SCORING
   Called whenever a checkbox changes state.
   Scoring: 50 base + 15 for step 1 + 5 for each other step.
   Levels unlock as more steps are completed.
   =========================================================== */
function updateProgress() {
  const checkboxes = document.querySelectorAll('.checklist-section input[type="checkbox"]');
  const progressBar = document.querySelector('.progress');
  const scoreDisplay = document.getElementById('score');
  const levelBadge = document.getElementById('level-badge');

  const total   = checkboxes.length;
  const checked = Array.from(checkboxes).filter(cb => cb.checked).length;
  const percent = (checked / total) * 100;

  // Scoring: first checkbox worth 15, rest worth 5 each
  let score = 50;
  checkboxes.forEach((cb, i) => {
    if (cb.checked) score += (i === 0) ? 15 : 5;
  });
  score = Math.min(score, 110);

  progressBar.style.width = percent + '%';
  scoreDisplay.textContent = `Score: ${score} / 110`;

  // Level badges
  let level = 'Cub';
  if (checked >= 4)           level = 'Roaring Cub';
  if (checked >= 7)           level = 'Proud Lion';
  if (checked === total)      level = 'Lion King 👑';
  levelBadge.textContent = `Level: ${level}`;

  // Confetti when all tasks are complete
  if (checked === total) {
    fireConfetti();
    showPopup('🦁 Lion King achieved! You crushed it!');
  }
}

/* ===========================================================
   CONFETTI
   Fired when all checkboxes are checked or the Roar button
   is clicked.
   =========================================================== */
function fireConfetti() {
  confetti({
    particleCount: 150,
    spread: 80,
    origin: { y: 0.6 }
  });
}

/* ===========================================================
   DARK / LIGHT MODE TOGGLE
   Persists preference to localStorage so it survives page reloads.
   =========================================================== */
function toggleTheme() {
  const body = document.body;
  const isDark = body.getAttribute('data-theme') === 'dark';
  const next = isDark ? 'light' : 'dark';
  body.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

/* ===========================================================
   FILE SUBMISSION
   Validates that at least 3 .png files are uploaded.
   =========================================================== */
function handleFileSubmit() {
  const files = document.getElementById('file-upload').files;
  if (files.length < 3) {
    showPopup('Upload 3 .png files: Head, Colored Lion, Filtered Lion!');
    return;
  }
  const message = files.length >= 4
    ? '🦁 Lion King submission received!'
    : '✅ Files submitted! Add a bonus trait for Lion King!';
  showPopup(message);
}

/* ===========================================================
   CAROUSEL SETUP
   Builds the gallery track from LION_IMAGES, then duplicates
   the set for a seamless infinite loop.
   =========================================================== */
function buildCarousel() {
  const track = document.querySelector('.carousel-track');
  if (!track) return;

  // Duplicate images so the loop is seamless
  const allImages = [...LION_IMAGES, ...LION_IMAGES];

  allImages.forEach(lion => {
    const item = document.createElement('div');
    item.className = 'carousel-item';
    item.innerHTML = `<img src="${lion.url}" alt="${lion.alt}" loading="lazy" />`;
    track.appendChild(item);
  });

  // Set the CSS custom property that drives the scroll animation distance
  const distance = LION_IMAGES.length * CAROUSEL_ITEM_WIDTH;
  track.style.setProperty('--scroll-distance', `-${distance}px`);
  track.style.width = `${allImages.length * CAROUSEL_ITEM_WIDTH}px`;

  // Update animation keyframe distance via inline style on the carousel section
  const style = document.createElement('style');
  style.textContent = `
    @keyframes scroll {
      0%   { transform: translateX(0); }
      100% { transform: translateX(-${distance}px); }
    }
  `;
  document.head.appendChild(style);
}

/* ===========================================================
   PAGE INIT
   Wires up all interactive elements once the DOM is ready.
   =========================================================== */
window.addEventListener('DOMContentLoaded', () => {

  // Restore saved theme (defaults to dark)
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.body.setAttribute('data-theme', savedTheme);

  // Checkboxes → progress bar
  document.querySelectorAll('.checklist-section input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', updateProgress);
  });

  // Lion emoji → toggle theme
  const emoji = document.querySelector('h1 .emoji');
  if (emoji) {
    emoji.addEventListener('click', toggleTheme);
    emoji.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') toggleTheme();
    });
  }

  // Download button and lion image → open download popup
  const downloadBtn = document.getElementById('download-button');
  if (downloadBtn) downloadBtn.addEventListener('click', showDownloadPopup);

  const lionImage = document.querySelector('.checklist-section img');
  if (lionImage) lionImage.addEventListener('click', showDownloadPopup);

  // File submission button
  const fileSubmit = document.getElementById('file-submit');
  if (fileSubmit) fileSubmit.addEventListener('click', handleFileSubmit);

  // Double-click outside popup → close it
  document.addEventListener('dblclick', e => {
    const popup = document.querySelector('.download-popup');
    if (popup && !popup.contains(e.target)) closeDownloadPopup();
  });

  // Build gallery carousel
  buildCarousel();
});
