let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');
let carouselDom = document.querySelector('.carousel');
let listItemDom = document.querySelector('.carousel .list');
let thumbnailDom = document.querySelector('.carousel .thumbnail');

let timeRunning = 3000;
let runTimeOut;
let runAutoRun;

nextDom.onclick = function() {
    showSlider('next');
    adjustThumbnails('next');
};

prevDom.onclick = function() {
    showSlider('prev'); // Ensure this line is present
    adjustThumbnails('prev'); // Add this line for adjusting thumbnails
};

function showSlider(type) {
    let itemSlider = document.querySelectorAll('.carousel .list .item');
    let itemThumbnail = document.querySelectorAll('.carousel .thumbnail .item');

    if (type === 'next') {
        listItemDom.appendChild(itemSlider[0]);
        thumbnailDom.appendChild(itemThumbnail[0]);
        carouselDom.classList.add('next');
    } else {
        let positionLastItem = itemSlider.length - 1;
        listItemDom.prepend(itemSlider[positionLastItem]);
        thumbnailDom.prepend(itemThumbnail[positionLastItem]);
        carouselDom.classList.add('prev');
    }

    clearTimeout(runTimeOut);
    runTimeOut = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timeRunning);

    clearTimeout(runAutoRun);
    runAutoRun = setTimeout(() => {
        nextDom.click();
    }, timeAuto);
}

function adjustThumbnails(type) {
    let thumbnails = document.querySelectorAll('.carousel .thumbnail .item');
    let lastThumbnailIndex = thumbnails.length - 1;

    if (type === 'prev') {
        let lastThumbnail = thumbnails[lastThumbnailIndex].cloneNode(true);
        thumbnailDom.prepend(lastThumbnail);
        thumbnails[lastThumbnailIndex].remove();
    } else {
        let firstThumbnail = thumbnails[0].cloneNode(true);
        thumbnailDom.appendChild(firstThumbnail);
        thumbnails[0].remove();
    }
}
