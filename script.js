const left = document.querySelector('.left');
const right = document.querySelector('.right');
const slider = document.querySelector('.slider');
const images = document.querySelectorAll('.image');
const length = images.length;
let slideNumber = 0;

const background = document.querySelector('.background');

// Update blurry background
function updateBackground(index) {
  const src = images[index].src;
  background.style.backgroundImage = `url('${src}')`;
}

// Initial background
updateBackground(slideNumber);

// Create dots dynamically
const bottom = document.querySelector('.bottom');
images.forEach(() => {
  const dot = document.createElement('div');
  dot.className = 'button';
  bottom.appendChild(dot);
});
const buttons = document.querySelectorAll('.button');

// Function to set active dot
function updateDots() {
  buttons.forEach((b, i) => {
    b.style.backgroundColor = i === slideNumber ? 'black' : 'transparent';
  });
}

// Dot click
buttons.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    slideNumber = i;
    updateSlider();
    stopSlide();
  });
  btn.addEventListener('mouseover', stopSlide);
  btn.addEventListener('mouseout', startSlide);
});

// Core slider update
function updateSlider() {
  slider.style.transform = `translateX(-${slideNumber * 800}px)`;
  updateBackground(slideNumber);
  updateDots();
}

// Navigation buttons
right.addEventListener('click', () => {
  slideNumber = (slideNumber + 1) % length;
  updateSlider();
});

left.addEventListener('click', () => {
  slideNumber = (slideNumber - 1 + length) % length;
  updateSlider();
});

// Auto-slide logic
let slideInterval;
function startSlide() {
  slideInterval = setInterval(() => {
    slideNumber = (slideNumber + 1) % length;
    updateSlider();
  }, 2500);
}
function stopSlide() {
  clearInterval(slideInterval);
}

// Pause on hover
[slider, left, right].forEach(el => {
  el.addEventListener('mouseover', stopSlide);
  el.addEventListener('mouseout', startSlide);
});

// Initialize
updateSlider();
startSlide();
