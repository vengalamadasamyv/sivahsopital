// Nav Sidebar
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const openBtn = document.getElementById('openSidebar');
    const closeBtn = document.getElementById('closeSidebar');
    const sideLinks = document.querySelectorAll('.side-link');
    const focusableSelector = 'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])';

    let previouslyFocused = null;

    function openSidebar() {
        previouslyFocused = document.activeElement;
        sidebar.classList.add('open');
        overlay.classList.add('visible');
        sidebar.setAttribute('aria-hidden', 'false');
        openBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';

        const first = sidebar.querySelector(focusableSelector);
        if (first) first.focus();

        document.addEventListener('focus', trapFocus, true);
        document.addEventListener('keydown', handleKeydown);
    }

    function closeSidebar() {
        sidebar.classList.remove('open');
        overlay.classList.remove('visible');
        sidebar.setAttribute('aria-hidden', 'true');
        openBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';

        document.removeEventListener('focus', trapFocus, true);
        document.removeEventListener('keydown', handleKeydown);

        if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus();
    }

    function trapFocus(e) {
        if (!sidebar.contains(e.target)) {
            e.stopPropagation();
            const first = sidebar.querySelector(focusableSelector);
            if (first) first.focus();
        }
    }

    function handleKeydown(e) {
        if (e.key === 'Escape') closeSidebar();

        if (e.key === 'Tab') {
            const focusables = Array.from(sidebar.querySelectorAll(focusableSelector)).filter(el => !el.disabled);
            if (focusables.length === 0) { e.preventDefault(); return; }

            const first = focusables[0];
            const last = focusables[focusables.length - 1];

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault(); last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault(); first.focus();
            }
        }
    }

    openBtn.addEventListener('click', openSidebar);
    closeBtn.addEventListener('click', closeSidebar);
    overlay.addEventListener('click', closeSidebar);

    sideLinks.forEach(link => {
        link.addEventListener('click', closeSidebar);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 880) closeSidebar();
    });


// Testimonial start
let slider = document.getElementById("slider");
let autoScroll;

/* AUTO SCROLL */
function startAutoScroll() {
    autoScroll = setInterval(() => {
        slider.scrollLeft += 2;
        if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
            slider.scrollLeft = 0;
        }
    }, 20);
}

function stopAutoScroll() {
    clearInterval(autoScroll);
}

startAutoScroll();
slider.addEventListener("mouseover", stopAutoScroll);
slider.addEventListener("mouseout", startAutoScroll);

/* NAVIGATION BUTTONS */
document.getElementById("prevBtn").onclick = () => slider.scrollLeft -= 300;
document.getElementById("nextBtn").onclick = () => slider.scrollLeft += 300;

/* CARD CLICK TO EXPAND */
const cards = document.querySelectorAll(".testimonial-card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        cards.forEach(c => c.classList.remove("expanded")); // remove from all
        card.classList.add("expanded"); // show clicked card
    });
});

/* VIDEO POPUP */
const playBtns = document.querySelectorAll(".play-btn");
const modal = document.getElementById("videoModal");
const video = document.getElementById("mainVideo");

playBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.stopPropagation(); // prevent card click
        stopAutoScroll();
        video.src = btn.getAttribute("data-video");
        modal.style.display = "flex";
    });
});

function closeVideo() {
    modal.style.display = "none";
    video.pause();
    video.src = "";
}

