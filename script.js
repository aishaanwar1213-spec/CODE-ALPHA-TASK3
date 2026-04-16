let currentIndex = 0;
const images = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

// --- Lightbox Functions ---
function openLightbox(index) {
    lightbox.style.display = "block";
    currentIndex = index;
    updateLightbox();
}

function closeLightbox() {
    lightbox.style.display = "none";
}

function changeImage(n) {
    currentIndex += n;
    if (currentIndex >= images.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = images.length - 1;
    updateLightbox();
}

function updateLightbox() {
    lightboxImg.src = images[currentIndex].src;
}

// --- Filter Functions ---
function filterSelection(c) {
    const items = document.getElementsByClassName("gallery-item");
    const btns = document.getElementsByClassName("btn");

    // Update active button
    for (let btn of btns) {
        btn.classList.remove("active");
        if (btn.innerText.toLowerCase() === c) btn.classList.add("active");
    }

    for (let item of items) {
        if (c === 'all') {
            item.style.display = "block";
        } else {
            item.classList.contains(c) ? item.style.display = "block" : item.style.display = "none";
        }
    }


}

let slideshowInterval;
let isPlaying = false;

// --- Search Functionality ---
function searchImages() {
    const input = document.getElementById('gallerySearch').value.toLowerCase();
    const items = document.querySelectorAll('.gallery-item');

    items.forEach(item => {
        const altText = item.querySelector('img').alt.toLowerCase();
        // Shows item if alt text matches search OR if search is empty
        if (altText.includes(input)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

// --- Auto-Slideshow Logic ---
function toggleSlideshow() {
    const playBtn = document.getElementById('playBtn');
    
    if (!isPlaying) {
        isPlaying = true;
        playBtn.innerText = "⏸ Pause";
        playBtn.classList.add('active');
        slideshowInterval = setInterval(() => {
            changeImage(1);
        }, 3000); // Changes image every 3 seconds
    } else {
        stopSlideshow();
    }
}

function stopSlideshow() {
    const playBtn = document.getElementById('playBtn');
    isPlaying = false;
    playBtn.innerText = "▶ Play";
    playBtn.classList.remove('active');
    clearInterval(slideshowInterval);
}

// Update closeLightbox to stop slideshow if it's running
function closeLightbox() {
    lightbox.style.display = "none";
    stopSlideshow();
}