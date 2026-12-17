// OPEN INVITATION
function openInvitation() {
    document.getElementById("cover").style.display = "none";

    const main = document.getElementById("main-content");
    main.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// COUNTDOWN
const weddingDate = new Date("December 20, 2026 09:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) / (1000 * 60)
    );
    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// RSVP FORM
document.getElementById("rsvp-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("guest-name").value.trim();
    const attendance = document.getElementById("attendance").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !attendance || !message) {
        alert("Silakan lengkapi semua data!");
        return;
    }

    document.getElementById("thank-you").classList.remove("hidden");

    this.reset();
});