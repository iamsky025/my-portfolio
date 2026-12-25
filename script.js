
// ==============================
// REVEAL SECTIONS ON SCROLL
// ==============================

const sections = document.querySelectorAll(".content-section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
});


// ==============================
// CURRENT YEAR
// ==============================

const year = new Date().getFullYear();

const footerYear = document.querySelector("#footer-year");

if (footerYear) {
    footerYear.textContent = year;
}


// ==============================
// MOBILE MENU SUPPORT
// ==============================

const navigationLinks = document.querySelectorAll(".bottom-bar a");

navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// ==============================
// PORTRAIT IMAGE FALLBACK
// ==============================

const portrait = document.querySelector(".portrait img");

if (portrait) {
    portrait.addEventListener("error", () => {
        console.error("Portrait image could not be loaded. Check sky.png.");
    });
}
