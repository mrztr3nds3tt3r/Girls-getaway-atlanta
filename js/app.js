


/* =========================================
THE GIRLS' GETAWAY — THE CITY TAKEOVER
Interactive Website Features
========================================= */

// =========================================
// 1. TRIP COUNTDOWN
// =========================================

// Add your actual trip date here when it is chosen.
// Format: "2027-06-18T15:00:00"
const tripDate = "";

const countdown = document.getElementById("countdown");

function updateCountdown() {
if (!countdown) return;

if (!tripDate) {
countdown.querySelectorAll("strong").forEach((number) => {
number.textContent = "--";
});

return;
}

const targetDate = new Date(tripDate).getTime();
const now = Date.now();
const difference = targetDate - now;

if (Number.isNaN(targetDate)) {
countdown.textContent = "Please enter a valid trip date.";
return;
}

if (difference <= 0) {
countdown.innerHTML = "<h3>THE GETAWAY IS HERE!</h3>";
return;
}

const days = Math.floor(difference / (1000 * 60 * 60 * 24));
const hours = Math.floor(
(difference / (1000 * 60 * 60)) % 24
);
const minutes = Math.floor(
(difference / (1000 * 60)) % 60
);
const seconds = Math.floor(
(difference / 1000) % 60
);

const values = [days, hours, minutes, seconds];

countdown.querySelectorAll("strong").forEach((number, index) => {
if (values[index] !== undefined) {
number.textContent = String(values[index]).padStart(2, "0");
}
});
}

updateCountdown();
setInterval(updateCountdown, 1000);


// =========================================
// 2. SMOOTH PAGE NAVIGATION
// =========================================

document.querySelectorAll('a[href^="#"]').forEach((link) => {
link.addEventListener("click", (event) => {
const targetId = link.getAttribute("href");

if (!targetId || targetId === "#") return;

const target = document.querySelector(targetId);

if (target) {
event.preventDefault();

target.scrollIntoView({
behavior: "smooth",
block: "start"
});
}
});
});


// =========================================
// 3. ITINERARY DETAILS
// =========================================

// The HTML <details> elements already support
// opening and closing each itinerary day.
// This adds a small accessibility improvement.

document.querySelectorAll("details").forEach((day) => {
const summary = day.querySelector("summary");

if (summary) {
summary.setAttribute("aria-expanded", day.open);

day.addEventListener("toggle", () => {
summary.setAttribute("aria-expanded", day.open);
});
}
});


// =========================================
// 4. PAGE READY
// =========================================

document.addEventListener("DOMContentLoaded", () => {
console.log("The Girls' Getaway is ready!");

document.querySelectorAll("img").forEach((photo) => {
photo.loading = "lazy";
});
});
