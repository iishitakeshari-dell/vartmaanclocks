
function updateClock() {

    // CHECK WHETHER THE CLOCK EXISTS ON THIS PAGE

    const digitalTime = document.getElementById("digital-time");
    const currentDate = document.getElementById("current-date");

    const hourHand = document.querySelector(".hour-hand");
    const minuteHand = document.querySelector(".minute-hand");
    const secondHand = document.querySelector(".second-hand");

    if (!digitalTime || !currentDate ||
        !hourHand || !minuteHand || !secondHand) {
        return;
    }

    const now = new Date();
    const timeZone = "Asia/Kolkata";

    // DIGITAL TIME

    const timeOptions = {
        timeZone: timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    };

    const time = new Intl.DateTimeFormat(
        "en-IN", timeOptions
    ).format(now);

    // CURRENT DATE

    const dateOptions = {
        timeZone: timeZone,
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    };

    const date = new Intl.DateTimeFormat(
        "en-IN", dateOptions
    ).format(now);

    // DISPLAY TIME AND DATE

    digitalTime.textContent = time;
    currentDate.textContent = date;

    // GET INDIVIDUAL TIME COMPONENTS

    const parts = new Intl.DateTimeFormat("en-IN", {
        timeZone: timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    }).formatToParts(now);

    function getPart(type) {
        return Number(
            parts.find(part => part.type === type).value
        );
    }

    const hours = getPart("hour") % 12;
    const minutes = getPart("minute");
    const seconds = getPart("second");

    // CALCULATE CLOCK HAND ROTATIONS

    const hourRotation = (hours * 30) + (minutes * 0.5);
    const minuteRotation = (minutes * 6) + (seconds * 0.1);
    const secondRotation = seconds * 6;

    // MOVE THE CLOCK HANDS

    hourHand.style.transform =
        `translateX(-50%) rotate(${hourRotation}deg)`;

    minuteHand.style.transform =
        `translateX(-50%) rotate(${minuteRotation}deg)`;

    secondHand.style.transform =
        `translateX(-50%) rotate(${secondRotation}deg)`;

}


// START THE CLOCK

updateClock();

setInterval(updateClock, 1000);

document.addEventListener("DOMContentLoaded", function () {

    const menuToggles = document.querySelectorAll(".menu-toggle");

    menuToggles.forEach(function (menuToggle) {

        const navbar = menuToggle.closest("header, nav");
        const navLinks = navbar?.querySelector(".nav-links");

        if (!navLinks) return;

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", isOpen);

        });

    });

});