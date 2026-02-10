/* ==================== CONTADOR REGRESIVO ==================== */
const targetDate = new Date("2026-02-16T17:00:00").getTime();
const timeBoxes = document.querySelectorAll(".time");

setInterval(() => {
    const now = Date.now();
    const diff = targetDate - now;

    if (diff <= 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    timeBoxes[0].childNodes[0].textContent = days;
    timeBoxes[1].childNodes[0].textContent = hours;
    timeBoxes[2].childNodes[0].textContent = mins;
    timeBoxes[3].childNodes[0].textContent = secs;
}, 1000);

/* ==================== ANIMACIONES SCROLL ==================== */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.observe').forEach(el => observer.observe(el));