gsap.registerPlugin(ScrollTrigger);

// --- 1. Real Stats Data (Complete 2007-2025) ---
const raceData = [
    { year: 2025, team: "Ferrari", wins: 0, poles: 0, pos: 6, points: 156 },
    { year: 2024, team: "Mercedes", wins: 2, poles: 0, pos: 6, points: 190 },
    { year: 2023, team: "Mercedes", wins: 0, poles: 1, pos: 3, points: 234 },
    { year: 2022, team: "Mercedes", wins: 0, poles: 0, pos: 6, points: 240 },
    { year: 2021, team: "Mercedes", wins: 8, poles: 5, pos: 2, points: 387.5 },
    { year: 2020, team: "Mercedes", wins: 11, poles: 10, pos: 1, points: 347 },
    { year: 2019, team: "Mercedes", wins: 11, poles: 5, pos: 1, points: 413 },
    { year: 2018, team: "Mercedes", wins: 11, poles: 11, pos: 1, points: 408 },
    { year: 2017, team: "Mercedes", wins: 9, poles: 11, pos: 1, points: 363 },
    { year: 2016, team: "Mercedes", wins: 10, poles: 12, pos: 2, points: 380 },
    { year: 2015, team: "Mercedes", wins: 10, poles: 11, pos: 1, points: 381 },
    { year: 2014, team: "Mercedes", wins: 11, poles: 7, pos: 1, points: 384 },
    { year: 2013, team: "Mercedes", wins: 1, poles: 5, pos: 4, points: 189 },
    { year: 2012, team: "McLaren", wins: 4, poles: 7, pos: 4, points: 190 },
    { year: 2011, team: "McLaren", wins: 3, poles: 1, pos: 5, points: 227 },
    { year: 2010, team: "McLaren", wins: 3, poles: 1, pos: 4, points: 240 },
    { year: 2009, team: "McLaren", wins: 2, poles: 4, pos: 5, points: 49 },
    { year: 2008, team: "McLaren", wins: 5, poles: 7, pos: 1, points: 98 },
    { year: 2007, team: "McLaren", wins: 4, poles: 6, pos: 2, points: 109 }
];

// --- 2. Table Sorting & Rendering ---
const tableBody = document.getElementById('stats-body');
let sortDirection = true; // true = descending

function renderTable(data) {
    tableBody.innerHTML = "";
    data.forEach(row => {
        const tr = document.createElement('tr');
        let posDisplay = row.pos;
        if(row.pos === 1) posDisplay = '🏆 1';
        
        tr.innerHTML = `
            <td>${row.year}</td>
            <td>${row.team}</td>
            <td>${row.wins}</td>
            <td>${row.poles}</td>
            <td>${row.points}</td>
            <td>${posDisplay}</td>
        `;
        tableBody.appendChild(tr);
    });
}

function sortTable(columnIndex) {
    const keys = ['year', 'team', 'wins', 'poles', 'points', 'pos'];
    const key = keys[columnIndex];
    
    raceData.sort((a, b) => {
        let valA = a[key];
        let valB = b[key];
        if (valA < valB) return sortDirection ? 1 : -1;
        if (valA > valB) return sortDirection ? -1 : 1;
        return 0;
    });
    
    sortDirection = !sortDirection; // toggle direction
    renderTable(raceData);
}

// Initial Render
renderTable(raceData);

// --- 3. Lightbox Logic ---
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openLightbox(element) {
    const img = element.querySelector('img');
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
    document.body.style.overflow = "hidden";
}

function closeLightbox() {
    lightbox.style.display = "none";
    document.body.style.overflow = "auto";
}

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

// --- 4. Gallery Filtering ---
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    items.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            gsap.to(item, { scale: 1, opacity: 1, display: 'block', duration: 0.4 });
        } else {
            gsap.to(item, { scale: 0, opacity: 0, display: 'none', duration: 0.4 });
        }
    });
    ScrollTrigger.refresh();
}

// --- 5. Mobile Menu Toggle ---
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.remove('active');
    });
});

// --- 6. Lively UI Features ---

// Custom Cursor
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

const interactables = document.querySelectorAll('a, button, .chapter h2, th, .stats-card, .bio-header');
interactables.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});

// Scroll Progress Bar
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.querySelector(".scroll-progress").style.width = scrolled + "%";
});

// --- 7. GSAP Animations & Scramble ---
window.addEventListener("load", () => {
    ScrollTrigger.refresh();
    
    // Parallax
    gsap.utils.toArray('.parallax-item').forEach(item => {
        gsap.fromTo(item, 
            { y: 50, opacity: 0 },
            { 
                y: 0, opacity: 1, duration: 1, 
                scrollTrigger: { trigger: item, start: "top 85%" }
            }
        );
    });

    gsap.to(".hero-content", {
        yPercent: 50, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true }
    });

    // Staggers
    gsap.from(".car-card", {
        scrollTrigger: { trigger: ".car-grid", start: "top 80%" },
        y: 50, opacity: 0, duration: 0.8, stagger: 0.1
    });

    gsap.fromTo(".timeline-item",
        { opacity: 0, x: -30 },
        { 
            opacity: 1, x: 0, duration: 0.6, stagger: 0.05,
            scrollTrigger: { trigger: ".timeline", start: "top 80%" }
        }
    );

    // Telemetry Scramble Effect (Replaces simple counter)
    const stats = document.querySelectorAll(".stat-num, .val"); 
    stats.forEach((stat) => {
        const originalText = stat.innerText;
        // Check if it starts with a number
        const numericPart = parseFloat(originalText);
        
        if (!isNaN(numericPart)) {
            ScrollTrigger.create({
                trigger: stat,
                start: "top 85%",
                onEnter: () => {
                    let iterations = 0;
                    const interval = setInterval(() => {
                        // Scramble with random numbers
                        stat.innerText = Math.floor(Math.random() * numericPart * 1.5); 
                        iterations++;
                        if (iterations > 10) { 
                            clearInterval(interval);
                            stat.innerText = originalText; 
                        }
                    }, 50); 
                },
                once: true 
            });
        }
    });
});

// --- 8. ScrollSpy ---
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    // Highlight "Connect" at bottom
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
        current = 'social';
    }

    navLinks.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href').includes(current)) {
            a.classList.add('active');
        }
    });
});

// --- 9. Theme Toggles ---
function toggleTheme() {
    document.body.classList.toggle("ferrari");
    const btn = document.querySelector('.theme-btn');
    if (document.body.classList.contains('ferrari')) {
        btn.innerText = "LEWIS MODE";
    } else {
        btn.innerText = "FERRARI MODE";
    }
}

function toggleLightMode() {
    document.body.classList.toggle("light-mode");
    const icon = document.querySelector('.light-btn i');
    if (document.body.classList.contains('light-mode')) {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    } else {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}