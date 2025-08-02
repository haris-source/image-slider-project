const left = document.querySelector('.left');
const right = document.querySelector('.right');
const slider = document.querySelector('.slider');
const images = document.querySelectorAll('.image');
const length = images.length;
let slideNumber = 1;

// start dots
const bottom = document.querySelector('.bottom');
for (let i = 0; i < length; i++) {
    const div = document.createElement('div');
    div.className = 'button';
    bottom.appendChild(div);
}
const buttons = document.querySelectorAll('.button');
buttons[0].style.backgroundColor = 'black';

const resetBg = () => {
    buttons.forEach(b => {
        b.style.backgroundColor = 'transparent';
        b.addEventListener('mouseover', stopSlide);
        b.addEventListener('mouseout', startSlide);

    });
};

buttons.forEach((btn, i) => {
    btn.addEventListener('click', () => {
        resetBg();
        slider.style.transform = `translateX(-${i * 800}px)`;
        slideNumber = i + 1;
        btn.style.backgroundColor = 'black';
    });
});

const changecolor = () => {
    resetBg();
    buttons[slideNumber - 1].style.backgroundColor = 'black';
};
// end buttons

const nextSlide = () => {
    slider.style.transform = `translateX(-${slideNumber * 800}px)`;
    slideNumber++;
};

const prevSlide = () => {
    slider.style.transform = `translateX(-${(slideNumber - 2) * 800}px)`;
    slideNumber--;
};

const getFirstSlide = () => {
    slider.style.transform = `translateX(0px)`;
    slideNumber = 1;
};

const getLastSlide = () => {
    slider.style.transform = `translateX(-${(length - 1) * 800}px)`;
    slideNumber = length;
};

right.addEventListener('click', () => {
    if (slideNumber < length) {
        nextSlide();
    } else {
        getFirstSlide();
    }
    changecolor();
});

left.addEventListener('click', () => {
    if (slideNumber > 1) {
        prevSlide();
    } else {
        getLastSlide();
    }
    changecolor();
});



// Auto slider
let slideInterval;

const startSlide = () => {

    clearInterval(slideInterval);

    slideInterval = setInterval(() => {
        if (slideNumber < length) {
            nextSlide();
        } else {
            getFirstSlide();
        }
        changecolor();
    }, 2500);
};

const stopSlide = () => {
    clearInterval(slideInterval);
};

startSlide();


slider.addEventListener('mouseover', stopSlide);
slider.addEventListener('mouseout', startSlide);
right.addEventListener('mouseover', stopSlide);
right.addEventListener('mouseout', startSlide);
left.addEventListener('mouseover', stopSlide);
left.addEventListener('mouseout', startSlide);
