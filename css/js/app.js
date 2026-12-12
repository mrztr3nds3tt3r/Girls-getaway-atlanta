

/* =========================================
THE CITY TAKEOVER
THE GIRLS' GETAWAY — INTERACTIONS
========================================= */

// Enter the trip date here when it is confirmed.
// Format: YYYY-MM-DDTHH:MM:SS
const tripDate = "";

function updateCountdown() {
const countdown = document.getElementById("countdown");

if (!countdown) return;

if (!tripDate) {
countdown.innerHTML = `
<div><strong>--</strong><span>DAYS</span></div>
<div><strong>--</strong><span>HOURS</span></div>
<div><strong>--</strong><span>MINUTES</span></div>
<div><strong>--</strong><span>SECONDS</span></div>
`;
return;
}

const target = new Date(tripDate).getTime();
const now = Date.now();
const difference = target - now;

if (difference <= 0) {
countdown.innerHTML = "<h3>THE GIRLS ARE OUTSIDE! ✨</h3>";
return;
}

const days = Math.floor(difference / 86400000);
const hours = Math.floor((difference % 86400000) / 3600000);
const minutes = Math.floor((difference % 3600000) / 60000);
const seconds = Math.floor((difference % 60000) / 1000);

countdown.innerHTML = `
<div><strong>${days}</strong><span>DAYS</span></div>
<div><strong>${hours}</strong><span>HOURS</span></div>
<div><strong>${minutes}</strong><span>MINUTES</span></div>
<div><strong>${seconds}</strong><span>SECONDS</span></div>
`;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
link.addEventListener("click", function(event) {
const destination = document.querySelector(this.getAttribute("href"));

if (destination) {
event.preventDefault();
destination.scrollIntoView({
behavior: "smooth"
});
}
});
});

console.log("The City Takeover is ready!");
