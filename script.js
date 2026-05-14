// Sticky Header Logic
const stickyHeader = document.getElementById('sticky-header');
const heroSection = document.getElementById('home');

// We use IntersectionObserver to know when the hero section is out of view
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            // When hero section is no longer intersecting (scrolled past), show sticky header
            if (!entry.isIntersecting) {
                stickyHeader.classList.add('visible');
            } else {
                stickyHeader.classList.remove('visible');
            }
        });
    },
    {
        root: null,
        threshold: 0,
        rootMargin: "-100px 0px 0px 0px" // Trigger slightly before it completes scrolling out
    }
);

observer.observe(heroSection);

// Carousel Logic
const track = document.getElementById('carousel-track');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let currentIndex = 0;

function updateCarousel() {
    // Get width of a single item plus gap
    const items = track.querySelectorAll('.carousel-item');
    if(items.length === 0) return;
    
    const itemWidth = items[0].getBoundingClientRect().width;
    
    // Gap calculation 
    let gap = 24;
    
    const moveAmount = (itemWidth + gap) * currentIndex;
    track.style.transform = `translateX(-${moveAmount}px)`;
}

nextBtn.addEventListener('click', () => {
    const items = track.querySelectorAll('.carousel-item');
    let visibleItems = 3;
    if(window.innerWidth <= 1024) visibleItems = 2;
    if(window.innerWidth <= 768) visibleItems = 1;

    if (currentIndex < items.length - visibleItems) {
        currentIndex++;
        updateCarousel();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
    }
});

window.addEventListener('resize', () => {
    // Prevent out-of-bounds index on screen resize
    const items = track.querySelectorAll('.carousel-item');
    let visibleItems = 3;
    if(window.innerWidth <= 1024) visibleItems = 2;
    if(window.innerWidth <= 768) visibleItems = 1;
    
    if (currentIndex > items.length - visibleItems) {
        currentIndex = Math.max(0, items.length - visibleItems);
    }
    updateCarousel();
});