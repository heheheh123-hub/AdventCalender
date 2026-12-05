
// ==========================================
// AYAT'S ADVENT CALENDAR
// ==========================================

const calendar = document.getElementById("calendar");

const progressCount = document.getElementById("progressCount");
const progressBar = document.getElementById("progressBar");

const surpriseModal = document.getElementById("surpriseModal");
const closeModal = document.getElementById("closeModal");

const modalDay = document.getElementById("modalDay");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");


// ==========================================
// DATE SETTINGS
// ==========================================

// December 2026 calendar
// Previous dates are available.
// Future dates remain locked.

const currentDate = new Date();

const currentYear = currentDate.getFullYear();
const currentMonth = currentDate.getMonth();
const currentDay = currentDate.getDate();

const isDecember2026 =
    currentYear === 2026 && currentMonth === 11;

let today = isDecember2026
    ? Math.min(Math.max(currentDay, 1), 25)
    : currentYear > 2026
        ? 25
        : currentYear === 2026
            ? 1
            : 0;


// ==========================================
// SURPRISE CONTENT
// ==========================================

// Temporary content.
// We'll personalise all 25 surprises later.

const surprises = [

    {
        title: "A Little Beginning",
        message: "December has arrived, and I have something special planned for you. This is just the beginning. ❤️"
    },

    {
        title: "A Little Reminder",
        message: "Out of all the people in this world, you're someone who makes mine feel a little more special."
    },

    {
        title: "Something Beautiful",
        message: "I hope today gives you a reason to smile, even if it's something really small."
    },

    {
        title: "A Little Compliment",
        message: "There are so many beautiful things about you, and I could spend forever telling you about them."
    },

    {
        title: "Just For You",
        message: "Here's a little reminder that someone is thinking about you today. Always. ❤️"
    }

];


// Generate placeholders for remaining days

for (let i = surprises.length; i < 25; i++) {

    surprises.push({
        title: "A Little Surprise",
        message: "Something special is waiting for you. More surprises are coming soon. ❤️"
    });

}


// ==========================================
// OPENED DOORS
// ==========================================

// Previously opened doors are remembered
// in this browser.

let openedDoors = [];

try {
    openedDoors = JSON.parse(
        localStorage.getItem("ayatAdventOpened")
    ) || [];
} catch (error) {
    openedDoors = [];
}


// ==========================================
// CREATE CALENDAR
// ==========================================

function createCalendar() {

    calendar.innerHTML = "";

    for (let day = 1; day <= 25; day++) {

        const door = document.createElement("button");

        door.className = "door";

        door.type = "button";

        door.setAttribute(
            "aria-label",
            `December ${day}`
        );

        door.innerHTML = `
            <span class="door-number">${day}</span>
        `;

        const isUnlocked = day <= today;

        const isOpened = openedDoors.includes(day);

        if (!isUnlocked) {

            door.classList.add("locked");

            door.innerHTML = `
                <span class="door-number">${day}</span>
            `;

        }

        if (isOpened) {
            door.classList.add("opened");
        }

        if (day === today && !isOpened) {
            door.classList.add("today");
        }

        door.addEventListener("click", () => {

            if (!isUnlocked) {
                return;
            }

            openDoor(day);

        });

        calendar.appendChild(door);

    }

    updateProgress();

}


// ==========================================
// OPEN A DOOR
// ==========================================


function openDoor(day) {

    const surprise = surprises[day - 1];

    if (!surprise) return;

    const doors = document.querySelectorAll(".door");
    const selectedDoor = doors[day - 1];

    if (!selectedDoor) return;

    // Save opened door

    if (!openedDoors.includes(day)) {

        openedDoors.push(day);

        try {
            localStorage.setItem(
                "ayatAdventOpened",
                JSON.stringify(openedDoors)
            );
        } catch (error) {
            console.warn("Could not save opened doors.");
        }

    }

    // Prepare surprise

    modalDay.textContent =
        `DECEMBER ${String(day).padStart(2, "0")}`;

    modalTitle.textContent = surprise.title;

    modalMessage.textContent = surprise.message;

    // Animate selected door

    selectedDoor.classList.add("zooming");

    // Show surprise after animation

    setTimeout(() => {

        surpriseModal.classList.remove("hidden");

        selectedDoor.classList.remove("zooming");

        createCalendar();

    }, 400);

}

// ==========================================
// PROGRESS
// ==========================================

function updateProgress() {

    const totalOpened = openedDoors.length;

    progressCount.textContent =
        `${totalOpened} / 25 OPENED`;

    progressBar.style.width =
        `${(totalOpened / 25) * 100}%`;

}


// ==========================================
// CLOSE MODAL
// ==========================================

function closeSurprise() {

    surpriseModal.classList.add("hidden");

}

closeModal.addEventListener(
    "click",
    closeSurprise
);

document.querySelector(
    ".modal-backdrop"
).addEventListener(
    "click",
    closeSurprise
);

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeSurprise();
    }

});


// ==========================================
// DISPLAY DATE
// ==========================================

document.getElementById("todayDate").textContent =
    "DECEMBER 2026";


// ==========================================
// SNOWFALL
// ==========================================

const snowContainer = document.getElementById("snow");

function createSnow() {

    for (let i = 0; i < 45; i++) {

        const snowflake = document.createElement("span");

        snowflake.className = "snowflake";

        snowflake.textContent = "❄";

        snowflake.style.left =
            Math.random() * 100 + "%";

        snowflake.style.fontSize =
            (Math.random() * 8 + 5) + "px";

        snowflake.style.animationDuration =
            (Math.random() * 10 + 8) + "s";

        snowflake.style.animationDelay =
            (Math.random() * -15) + "s";

        snowContainer.appendChild(snowflake);

    }

}


// ==========================================
// START WEBSITE
// ==========================================

createCalendar();

createSnow();

console.log("AYAT'S ADVENT CALENDAR IS READY ❤️");
