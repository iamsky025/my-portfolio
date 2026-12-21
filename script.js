function showMessage() {
    alert("Hello! Welcome to my portfolio.");
}

function changeTheme() {
    document.body.classList.toggle("light-mode");
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
}

window.onscroll = function() {
    const button = document.getElementById("up");

    const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 5;

    button.style.display = atBottom ? "flex" : "none";
};

function showProject(project) {
    const modal = document.getElementById("projectModal");
    const title = document.getElementById("modalTitle");
    const description = document.getElementById("modalDescription");

    if (project === "portfolio") {
        title.textContent = "Personal Portfolio";
        description.textContent = "A personal website built using HTML, CSS and JavaScript to showcase my skills, projects and contact information.";
    }
    else if (project === "network") {
        title.textContent = "Network Configuration Lab";
        description.textContent = "A simulated network configured using Cisco Packet Tracer, featuring IP addressing, DHCP, router configuration and connectivity testing.";
    }
    else if (project === "cybersecurity") {
        title.textContent = "Cybersecurity Lab";
        description.textContent = "A practical learning environment using Kali Linux and tools such as Nmap to explore network scanning, enumeration and vulnerability assessment.";
    }

    modal.style.display = "flex";
}

function closeProject() {
    document.getElementById("projectModal").style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("projectModal");

    if (event.target === modal) {
        closeProject();
    }
};


/* =====================================
   FINAL HERO READABILITY & PORTRAIT FIX
===================================== */

/* Consistent charcoal grey text */

.hero-label,
.hero-description,
.image-caption {
    color: #111111;
}

/* About/hero paragraph readability */

.hero-description {
    font-size: 17px;
    line-height: 1.9;
    font-weight: 500;
    max-width: 480px;
}

/* Remove the unnecessary 2026 stamp */

.hero-stamp {
    display: none !important;
}

/* Restore natural portrait colours */

.image-frame img {
    filter: none;
    object-position: center;
}

/* Keep portrait frame clean */

.image-frame {
    border-color: var(--red);
    box-shadow: 15px 15px 0 var(--ink);
}

/* Smooth text appearance */

.hero-label {
    font-weight: 800;
    letter-spacing: 2px;
}

.image-caption {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.5px;
}
