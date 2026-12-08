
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
    { day: 1, type: "letter", title: "A Little Beginning", message: "A little something to begin your December. ❤️" },
    { day: 2, type: "letter", title: "Something About You", message: "There are so many little things about you that make you special." },
    { day: 3, type: "photo", title: "A Little Glimpse", message: "A photograph saved because it makes me smile." },
    { day: 4, type: "memory", title: "A Moment to Keep", message: "Some moments deserve their own little place in time." },
    { day: 5, type: "letter", title: "Five Things", message: "Five little reasons why you mean so much to me." },

    { day: 6, type: "letter", title: "A Note for You", message: "Your next little surprise is waiting." },
    { day: 7, type: "photo", title: "A Favourite", message: "A little photograph, just for you." },
    { day: 8, type: "memory", title: "Remember This?", message: "A memory worth keeping close." },
    { day: 9, type: "letter", title: "If You Ever Wonder", message: "A little reminder of how special you are." },
    { day: 10, type: "interactive", title: "A Little Challenge", message: "A surprise challenge is waiting for you." },

    { day: 11, type: "letter", title: "My Favourite Person", message: "A little appreciation for my favourite person." },
    { day: 12, type: "photo", title: "Picture Perfect", message: "A photograph to make your day." },
    { day: 13, type: "memory", title: "A Moment in Time", message: "A little moment that deserves to be remembered." },
    { day: 14, type: "letter", title: "A Sunday Letter", message: "A little love, wrapped up in words." },
    { day: 15, type: "interactive", title: "Your Little Surprise", message: "Something different is waiting for you." },

    { day: 16, type: "letter", title: "The Little Things", message: "It's the little things about you that mean so much." },
    { day: 17, type: "photo", title: "A Picture for You", message: "A little piece of December, saved for you." },
    { day: 18, type: "memory", title: "One to Remember", message: "Some memories deserve to be revisited." },
    { day: 19, type: "letter", title: "A Few Words", message: "A few words that I hope make you smile." },
    { day: 20, type: "interactive", title: "A Tiny Adventure", message: "Your next little adventure awaits." },

    { day: 21, type: "letter", title: "Getting Closer", message: "December is getting closer to your special day." },
    { day: 22, type: "photo", title: "A Little Treasure", message: "A photograph with a little extra meaning." },
    { day: 23, type: "memory", title: "Almost There", message: "One more memory to keep close." },
    { day: 24, type: "letter", title: "The Night Before", message: "Tomorrow is all about you." },
    { day: 25, type: "birthday", title: "Happy 18th Birthday, My Love ❤️", message: "Happy birthday, meri jaan. This entire little December adventure has been leading to you. I hope your day is as beautiful and special as you are." }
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


function renderSurpriseContent(surprise) {
    modalMessage.replaceChildren();

    const typeLabels = {
        letter: "A LETTER FOR YOU",
        photo: "A PHOTOGRAPH FOR YOU",
        video: "A LITTLE FILM",
        memory: "A MEMORY TO KEEP",
        interactive: "A LITTLE ADVENTURE",
        birthday: "YOUR SPECIAL DAY"
    };

    const typeLabel = document.createElement("div");
    typeLabel.className = "surprise-type-label";
    typeLabel.textContent = typeLabels[surprise.type] || "A SURPRISE";

    const message = document.createElement("p");
    message.className = "surprise-description";
    message.textContent = surprise.message;

    modalMessage.appendChild(typeLabel);

    if (surprise.type === "photo") {
        if (surprise.media) {
            const photo = document.createElement("img");
            photo.src = surprise.media;
            photo.alt = "A special photograph";
            photo.className = "surprise-media";
            modalMessage.appendChild(photo);
        } else {
            const placeholder = document.createElement("div");
            placeholder.className = "surprise-placeholder";
            placeholder.textContent = "✧  YOUR PHOTO WILL GO HERE  ✧";
            modalMessage.appendChild(placeholder);
        }
    }

    if (surprise.type === "video") {
        if (surprise.media) {
            const video = document.createElement("video");
            video.src = surprise.media;
            video.controls = true;
            video.playsInline = true;
            video.className = "surprise-media";
            modalMessage.appendChild(video);
        } else {
            const placeholder = document.createElement("div");
            placeholder.className = "surprise-placeholder";
            placeholder.textContent = "▶  YOUR VIDEO WILL GO HERE  ◀";
            modalMessage.appendChild(placeholder);
        }
    }

    if (surprise.type === "memory") {
        const ornament = document.createElement("div");
        ornament.className = "memory-ornament";
        ornament.textContent = "❧  ✦  ❧";
        modalMessage.appendChild(ornament);
    }

    if (surprise.type === "interactive") {
        const ornament = document.createElement("div");
        ornament.className = "interactive-ornament";
        ornament.textContent = "✧  SOMETHING SPECIAL AWAITS  ✧";
        modalMessage.appendChild(ornament);
    }

    if (surprise.type === "birthday") {
        const ornament = document.createElement("div");
        ornament.className = "birthday-ornament";
        ornament.textContent = "25  ✦  HAPPY BIRTHDAY  ✦  25";
        modalMessage.appendChild(ornament);
    }

    modalMessage.appendChild(message);
}

function renderSurpriseContent(surprise) {
    modalMessage.replaceChildren();

    const typeLabels = {
        letter: "A LETTER FOR YOU",
        photo: "A PHOTOGRAPH FOR YOU",
        video: "A LITTLE FILM",
        memory: "A MEMORY TO KEEP",
        interactive: "A LITTLE ADVENTURE",
        birthday: "YOUR SPECIAL DAY"
    };

    const typeLabel = document.createElement("div");
    typeLabel.className = "surprise-type-label";
    typeLabel.textContent = typeLabels[surprise.type] || "A SURPRISE";

    const message = document.createElement("p");
    message.className = "surprise-description";
    message.textContent = surprise.message;

    modalMessage.appendChild(typeLabel);

    if (surprise.type === "photo") {
        if (surprise.media) {
            const photo = document.createElement("img");
            photo.src = surprise.media;
            photo.alt = "A special photograph";
            photo.className = "surprise-media";
            modalMessage.appendChild(photo);
        } else {
            const placeholder = document.createElement("div");
            placeholder.className = "surprise-placeholder";
            placeholder.textContent = "✧  YOUR PHOTO WILL GO HERE  ✧";
            modalMessage.appendChild(placeholder);
        }
    }

    if (surprise.type === "video") {
        if (surprise.media) {
            const video = document.createElement("video");
            video.src = surprise.media;
            video.controls = true;
            video.playsInline = true;
            video.className = "surprise-media";
            modalMessage.appendChild(video);
        } else {
            const placeholder = document.createElement("div");
            placeholder.className = "surprise-placeholder";
            placeholder.textContent = "▶  YOUR VIDEO WILL GO HERE  ◀";
            modalMessage.appendChild(placeholder);
        }
    }

    if (surprise.type === "memory") {
        const ornament = document.createElement("div");
        ornament.className = "memory-ornament";
        ornament.textContent = "❧  ✦  ❧";
        modalMessage.appendChild(ornament);
    }

    if (surprise.type === "interactive") {
        const ornament = document.createElement("div");
        ornament.className = "interactive-ornament";
        ornament.textContent = "✧  SOMETHING SPECIAL AWAITS  ✧";
        modalMessage.appendChild(ornament);
    }

    if (surprise.type === "birthday") {
        const ornament = document.createElement("div");
        ornament.className = "birthday-ornament";
        ornament.textContent = "25  ✦  HAPPY BIRTHDAY  ✦  25";
        modalMessage.appendChild(ornament);
    }

    modalMessage.appendChild(message);
}



function createRevealSparkles() {
    const sparkleSymbols = ["✦", "✧", "⋆", "·"];

    for (let i = 0; i < 28; i++) {
        const sparkle = document.createElement("span");

        sparkle.className = "reveal-sparkle";
        sparkle.textContent =
            sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];

        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = Math.random() * 100 + "%";
        sparkle.style.animationDelay = Math.random() * 0.8 + "s";

        surpriseModal.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 2400);
    }
}

function openDoor(day) {
    const surprise = surprises[day - 1];

    if (!surprise) return;

    const selectedDoor = document.querySelectorAll(".door")[day - 1];

    if (!selectedDoor || selectedDoor.classList.contains("locked")) return;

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

    modalDay.textContent =
        `DECEMBER ${String(day).padStart(2, "0")}`;

    modalTitle.textContent = surprise.title;

    renderSurpriseContent(surprise);

    selectedDoor.classList.add("zooming");

    setTimeout(() => {
        surpriseModal.classList.remove("hidden");
        createRevealSparkles();
        selectedDoor.classList.remove("zooming");
        createCalendar();
    }, 650);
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


/* =====================================
   LIVE BIRTHDAY COUNTDOWN
===================================== */

(function startBirthdayCountdown() {
    const birthdayTarget = new Date(2026, 11, 25, 0, 0, 0);

    const daysElement = document.getElementById("countdownDays");
    const hoursElement = document.getElementById("countdownHours");
    const minutesElement = document.getElementById("countdownMinutes");
    const secondsElement = document.getElementById("countdownSeconds");
    const noteElement = document.querySelector(".countdown-note");

    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        return;
    }

    function updateCountdown() {
        const now = new Date();
        const difference = birthdayTarget.getTime() - now.getTime();

        if (difference <= 0) {
            daysElement.textContent = "00";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";

            if (noteElement) {
                noteElement.textContent =
                    now.getDate() === 25 && now.getMonth() === 11 && now.getFullYear() === 2026
                        ? "TODAY IS YOUR DAY. HAPPY BIRTHDAY ❤️"
                        : "The countdown has ended.";
            }

            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        daysElement.textContent = String(days).padStart(2, "0");
        hoursElement.textContent = String(hours).padStart(2, "0");
        minutesElement.textContent = String(minutes).padStart(2, "0");
        secondsElement.textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
})();
