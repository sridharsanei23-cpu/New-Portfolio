/* Cursor glow */
const glow = document.querySelector('.cursor-glow');
window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});

/* Magnetic Hire Me button */
const magnetic = document.querySelector('.magnetic');

magnetic.addEventListener('mousemove', e => {
    const rect = magnetic.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    magnetic.style.transform =
        `translate(${x * 0.25}px, ${y * 0.25}px) scale(1.05)`;
});

magnetic.addEventListener('mouseleave', () => {
    magnetic.style.transform = "translate(0,0) scale(1)";
});

/* Modal open / close */
const hireBtn = document.getElementById("hireBtn");
const modal = document.getElementById("contactModal");
const closeBtn = document.getElementById("closeModal");

hireBtn.addEventListener("click", () => {
    modal.classList.add("show");
});

closeBtn.addEventListener("click", () => {
    modal.classList.remove("show");
});

modal.addEventListener("click", e => {
    if (e.target === modal) {
        modal.classList.remove("show");
    }
});
