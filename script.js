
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
        day: 1,
        type: "letter",
        title: "A Little Beginning",
        message: "Meri jaan, welcome to your very own December. I wanted to give you something that would make you smile, something you could open every day and know that someone put so much love into making it. Every little door has something waiting for you. I hope you enjoy every bit of it. ❤️",
        experience: "welcome"
    },
    {
        day: 2,
        type: "photo",
        title: "My Favourite Picture of You",
        message: "I could look at this picture a thousand times and still find another reason to adore you.",
        experience: "photo",
        media: ""
    },
    {
        day: 3,
        type: "interactive",
        title: "Ten Things I Adore About You",
        message: "There are more than ten by the way these are just a snippet of some",
        experience: "compliments",
        items: [
            "The sudden, reckless lighting up of your eyes behind your glasses when something excites you, almost like watching a dark room get set ablaze from the inside out",
            "The sound of you completely losing control to your own laugh, breathless and unguarded, until it ruins every ounce of composure I had left",
            "Your smile is the exact moment my whole world remembers how to breathe",
            "Every micro-expression you pull without realising, the slight scrunch of your nose, the stubborn tilt of your head, the way your pout threatens me before you even speal",
            "The fierce, quiet tenderness you hide beneath your armour, the softness you onle bleed out in small gestures towards me",
            "The low, hypnotic drag of your voice against my ear that slows my pulse, quets every storm in my head, and pulls me straight to my knees",
            "That sharp and unshakeable fire in you, the way you refuse to give up and do everything which is such an intoxicating ambition",
            "Every specific detail sewn into your soul, the exact thing which made me fall for you so hard that even breathing is done for just to be with you",
            "The quiet magic you carry that turns dead air and wasted afternoons into the memories I could only ever want",
            "Simply the fact that you're you. That's more than I ever knew how to ask for"
        ]
    },
    {
        day: 4,
        type: "video",
        title: "A Little Film",
        message: "A little moment of you that I wanted to keep close.",
        experience: "video",
        media: ""
    },
    {
        day: 5,
        type: "letter",
        title: "If I Could Give You Anything",
        message: "Meri jaan, If I could give you anything in this world, I wouldn’t bother with things that fade or sit behind glass—none of it holds a candle to the fire you already carry in your chest. I would give you a single night inside my head, just so you could feel the exact wreckage you cause in me. I’d let you hear how violently my pulse changes the second your voice enters my ear, and let you feel the pull in my ribs every time your eyes lock onto mine through those frames—unguarded, sharp, and completely lethal. I’d make you see yourself the way I see you when the light hits your skin and you aren’t even trying: intoxicating, untouchable, and entirely mine to use, to own, to live with, to enjoy life with. If I could give you anything, I would strip every ounce of distance out of existence and put my hands on you right now. No more screens, no more aching through glass, no more staring at pictures wishing my thumb could trace the curve of your lips or brush the edge of that cloth sitting against your collarbone. I’d give you the warmth of my chest against your back, my breath right against your temple, and the kind of fierce, breathless closeness where the rest of the world goes completely dead silent and there’s nothing left but the two of us. I would give you a sanctuary built purely around your peace—where you never have to swallow your feelings, never have to brace yourself, and never have to wear your armor for a single second. I’d take every heavy thought that keeps you awake and burn it down myself, leaving you with nothing but quiet mornings, steady hands holding yours, and the unshakeable certainty that you are worshipped for every sharp edge, every stubborn glance, and every soft piece you only ever bleed out for me. More than anything, bubba, if I could give you anything, I’d give you the proof—etched straight into your bones—that my heart doesn't know how to beat for anyone else. Not in this lifetime, not in any other. You are the fever I never want to break, the quiet I’ve been starving for, and the only person on this earth I will ever belong to completely. Your, and forever yours, Your gimp/prick/pleb/shmuck/plonker/donkey..",
        experience: "letter"
    },
    {
        day: 6,
        type: "photo",
        title: "The Photo Collection",
        message: "A little collection of the girl who somehow manages to make my day just by being herself.",
        experience: "gallery",
        media: []
    },
    {
        day: 7,
        type: "interactive",
        title: "A Constellation Named After You",
        message: "Some stars deserve to have their own constellation. I think you know which one I'm talking about.",
        experience: "constellation"
    },
    {
        day: 8,
        type: "letter",
        title: "Open When You Miss Me",
        message: "If you're reading this because you miss me, come here for a second, meri jaan. I wish I could close the distance between us right now. Until I can, remember that you're loved, that you're thought about, and that there's someone who cannot wait for all the moments we'll get to share. Sending you the biggest hug.",
        experience: "letter"
    },
    {
        day: 9,
        type: "interactive",
        title: "Our Soundtrack",
        message: "Songs that deserve a little place in our story.",
        experience: "playlist",
        items: [
            "Song one — add our song here",
            "Song two — a song that reminds me of you",
            "Song three — one for our late-night calls",
            "Song four — one for our future memories"
        ]
    },
    {
        day: 10,
        type: "interactive",
        title: "How Well Do You Know Us?",
        message: "Let's see how well you know the little world we've made together.",
        experience: "quiz",
        question: "Which of these is your favourite flower?",
        options: ["Rose", "Dahlia", "Tulip", "Sunflower"],
        answer: 1,
        correctMessage: "Of course you know that one, pretty bunny. ❤️",
        wrongMessage: "Hehe, it's your favourite dahlia! You should know this one."
    },
    {
        day: 11,
        type: "memory",
        title: "A Moment I'll Never Forget",
        message: "Some moments might seem small to everyone else, but they become precious when they're connected to someone you love. This is a little space for one of those moments.",
        experience: "memory",
        memory: "Add a favourite conversation or moment between you two here."
    },
    {
        day: 12,
        type: "interactive",
        title: "Our Little Forever",
        message: "A celebration of us, of everything we've shared, and everything still waiting for us.",
        experience: "anniversary",
        items: [
            "The beginning of our story.",
            "All those conversations that turned into hours.",
            "The little jokes only we understand.",
            "The moments that made us smile.",
            "Everything we still have to experience together."
        ]
    },
    {
        day: 13,
        type: "interactive",
        title: "A Bouquet for You",
        message: "A bouquet of your favourite flowers, because you deserve flowers on ordinary days too.",
        experience: "bouquet"
    },
    {
        day: 14,
        type: "interactive",
        title: "The Little Things",
        message: "It's not always the big things. Sometimes it's the tiniest details that make someone so special.",
        experience: "littlethings",
        items: [
            "The way you say certain words.",
            "Your little reactions.",
            "The expressions you make.",
            "The way you brighten up a conversation.",
            "The little things you probably don't even realise I notice."
        ]
    },
    {
        day: 15,
        type: "interactive",
        title: "Unlock My Heart",
        message: "A little puzzle stands between you and a secret.",
        experience: "puzzle",
        question: "What four-letter name makes my world brighter?",
        answer: "AYAT",
        reveal: "Correct! It's you, always you. ❤️"
    },
    {
        day: 16,
        type: "interactive",
        title: "Avengers: Doomsday",
        message: "The universe is in danger. Your mission: prove you're ready for the multiverse.",
        experience: "doomsday",
        question: "Who is the central villain associated with Avengers: Doomsday?",
        options: ["Thanos", "Doctor Doom", "Ultron", "Loki"],
        answer: 1,
        correctMessage: "MISSION COMPLETE. Doctor Doom would be proud.",
        wrongMessage: "Not quite, recruit. Try again!"
    },
    {
        day: 17,
        type: "video",
        title: "Just You",
        message: "Because sometimes I don't need a reason to admire you. I just do.",
        experience: "video",
        media: ""
    },
    {
        day: 18,
        type: "interactive",
        title: "Things I Want Us to Experience",
        message: "A little wishlist for all the memories still waiting for us.",
        experience: "future",
        items: [
            "Finally meeting and getting that first hug.",
            "Going on our first proper date.",
            "Taking ridiculous amounts of pictures together.",
            "Exploring somewhere beautiful.",
            "Laughing together without having to say goodbye through a screen.",
            "Making ordinary days unforgettable."
        ]
    },
    {
        day: 19,
        type: "interactive",
        title: "Scratch to Reveal",
        message: "There's a little message hiding underneath. Go on, reveal it.",
        experience: "scratch",
        reveal: "You're one of my favourite reasons to smile. I hope you never forget that."
    },
    {
        day: 20,
        type: "interactive",
        title: "Choose Your Surprise",
        message: "Three little presents. Pick whichever one your heart wants.",
        experience: "gifts",
        gifts: [
            {
                name: "A Hug",
                message: "Imagine the biggest, warmest hug. The kind where neither of us wants to let go."
            },
            {
                name: "A Compliment",
                message: "You're genuinely one of the most beautiful people I've ever known, inside and out."
            },
            {
                name: "A Wish",
                message: "I wish for more days with you, more laughter, more memories and a future full of us."
            }
        ]
    },
    {
        day: 21,
        type: "memory",
        title: "Our Funniest Moments",
        message: "A collection of the moments that make absolutely no sense to anyone else but us.",
        experience: "funny",
        items: [
            "Add one of your funniest screenshots here.",
            "Add an inside joke here.",
            "Add a silly conversation here."
        ]
    },
    {
        day: 22,
        type: "interactive",
        title: "A Little Escape to Alicante",
        message: "A little Mediterranean daydream. Imagine us exploring somewhere beautiful together.",
        experience: "alicante",
        items: [
            "Walk beside the beautiful Mediterranean sea.",
            "Explore the streets of Alicante.",
            "Visit Santa Bárbara Castle.",
            "Watch the sunset together.",
            "Take far too many pictures."
        ]
    },
    {
        day: 23,
        type: "interactive",
        title: "Reasons to Smile",
        message: "Tap the button whenever you need another reminder.",
        experience: "complimentGenerator",
        items: [
            "You're beautiful, and I hope you know it.",
            "You make my days better just by being in them.",
            "Your smile deserves to be seen a million times.",
            "You are loved more than you realise.",
            "You're my gorgeous angel.",
            "Never underestimate how special you are."
        ]
    },
    {
        day: 24,
        type: "letter",
        title: "One More Sleep",
        message: "Tomorrow is your day, meri jaan. I hope you wake up smiling, knowing that someone is celebrating you with all his heart. I have one more surprise waiting for you. Until then, get some rest, my pretty bunny. ❤️",
        experience: "letter"
    },
    {
        day: 25,
        type: "birthday",
        title: "Happy 18th Birthday, Meri Jaan",
        message: "Happy birthday, my gorgeous angel. Eighteen looks beautiful on you already. I hope this new chapter brings you happiness, peace, opportunities, laughter and every beautiful thing your heart has been wishing for. I'm so grateful that I get to celebrate you. You deserve to feel special today and every day. I love you, meri jaan. ❤️",
        experience: "birthday"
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

    function addText(text, className = "surprise-description") {
        const element = document.createElement("p");
        element.className = className;
        element.textContent = text;
        modalMessage.appendChild(element);
        return element;
    }

    function addButton(text, callback) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "secret-reveal-button";
        button.textContent = text;
        button.addEventListener("click", callback);
        modalMessage.appendChild(button);
        return button;
    }

    function addReveal(buttonText, revealText) {
        const reveal = document.createElement("div");
        reveal.className = "secret-reveal hidden";
        reveal.textContent = revealText;

        addButton(buttonText, () => {
            reveal.classList.remove("hidden");
            reveal.classList.add("secret-revealed");
        });

        modalMessage.appendChild(reveal);
    }

    const typeLabel = document.createElement("div");
    typeLabel.className = "surprise-type-label";
    typeLabel.textContent = typeLabels[surprise.type] || "A SURPRISE";
    modalMessage.appendChild(typeLabel);

/* WELCOME EXPERIENCE */
if (surprise.experience === "welcome") {
    addText("✦ A LITTLE SOMETHING, MADE JUST FOR YOU ✦", "interactive-ornament");

    addReveal(
        "OPEN YOUR FIRST LITTLE SURPRISE",
        "Meri jaan, if I could wrap up all the love I have for you and put it inside this little calendar, I would. Every door is a reminder that you're thought about, appreciated and loved. I hope December gives you as many reasons to smile as you give me. ❤️"
    );

    addText("25 DAYS. 25 LITTLE SURPRISES. ONE VERY SPECIAL GIRL.", "surprise-placeholder");
}

    /* PHOTOGRAPH */
    if (surprise.experience === "photo") {
        if (surprise.media) {
            const photo = document.createElement("img");
            photo.src = surprise.media;
            photo.alt = "A special photograph of Ayat";
            photo.className = "surprise-media";
            modalMessage.appendChild(photo);
        } else {
            addText("✧ YOUR PHOTO WILL GO HERE ✧", "surprise-placeholder");
        }
    }

    /* VIDEO */
    if (surprise.experience === "video") {
        if (surprise.media) {
            const video = document.createElement("video");
            video.src = surprise.media;
            video.controls = true;
            video.playsInline = true;
            video.className = "surprise-media";
            modalMessage.appendChild(video);
        } else {
            addText("▶ YOUR VIDEO WILL GO HERE ◀", "surprise-placeholder");
        }
    }

    /* PHOTO GALLERY */
    if (surprise.experience === "gallery") {
        if (surprise.media && surprise.media.length > 0) {
            const gallery = document.createElement("div");
            gallery.className = "surprise-gallery";

            surprise.media.forEach((src, index) => {
                const photo = document.createElement("img");
                photo.src = src;
                photo.alt = `Special photograph ${index + 1}`;
                photo.className = "surprise-media";
                gallery.appendChild(photo);
            });

            modalMessage.appendChild(gallery);
        } else {
            addText("✧ YOUR LITTLE PHOTO GALLERY WILL GO HERE ✧", "surprise-placeholder");
        }
    }

    /* TEN COMPLIMENTS */
    if (surprise.experience === "compliments") {
        addText("Open each little reminder. Every one is yours.");

        surprise.items.forEach((item, index) => {
            addReveal(`REASON ${index + 1} ✦`, item);
        });
    }

    /* CONSTELLATION */
    if (surprise.experience === "constellation") {
        const sky = document.createElement("div");
        sky.className = "constellation-sky";
        sky.textContent = "✦  ·  ✧  ·  ★  ·  ✦  ·  ✧";

        const name = document.createElement("div");
        name.className = "constellation-name";
        name.textContent = "AYAT";

        sky.appendChild(name);
        sky.append("✧  ·  ★  ·  ✦  ·  ✧  ·  ★");
        modalMessage.appendChild(sky);

        addText("If I could name a constellation after someone, it would have your name written across the stars.");
    }

    /* PLAYLIST */
    if (surprise.experience === "playlist") {
        addText("Your little soundtrack:");

        surprise.items.forEach((item, index) => {
            const track = document.createElement("div");
            track.className = "surprise-list-item";
            track.textContent = `♫  ${String(index + 1).padStart(2, "0")} — ${item}`;
            modalMessage.appendChild(track);
        });

        addText("You can add song links to these later.");
    }

    /* QUIZZES */
    if (surprise.experience === "quiz" || surprise.experience === "doomsday") {
        addText(surprise.question, "interactive-question");

        const answers = document.createElement("div");
        answers.className = "quiz-options";

        const result = document.createElement("p");
        result.className = "quiz-result";

        surprise.options.forEach((option, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "quiz-option";
            button.textContent = option;

            button.addEventListener("click", () => {
                result.textContent = index === surprise.answer
                    ? surprise.correctMessage
                    : surprise.wrongMessage;

                result.classList.add("secret-revealed");

                answers.querySelectorAll("button").forEach(choice => {
                    choice.disabled = true;
                });
            });

            answers.appendChild(button);
        });

        modalMessage.appendChild(answers);
        modalMessage.appendChild(result);
    }

    /* MEMORY */
    if (surprise.experience === "memory") {
        addText("❧  ✦  ❧", "memory-ornament");
        addReveal("OPEN THIS MEMORY", surprise.memory);
    }

    /* ANNIVERSARY */
    if (surprise.experience === "anniversary") {
        addText("A LITTLE TIMELINE OF US", "interactive-ornament");

        surprise.items.forEach((item, index) => {
            const moment = document.createElement("div");
            moment.className = "surprise-list-item";
            moment.textContent = `✦  ${item}`;
            modalMessage.appendChild(moment);
        });

        addReveal(
            "ONE LAST THING...",
            "No matter how many days pass, I hope we keep finding new reasons to choose each other. Here's to everything still ahead of us. ❤️"
        );
    }

    /* VIRTUAL BOUQUET */
    if (surprise.experience === "bouquet") {
        const flowers = document.createElement("div");
        flowers.className = "virtual-bouquet";
        flowers.textContent = "🌺  🌸  🌺";
        modalMessage.appendChild(flowers);

        addText("A little bouquet of dahlias for my favourite girl.");
        addReveal(
            "READ THE LITTLE NOTE",
            "I wish I could hand you these flowers myself. Until then, here's a whole bouquet of love, just for you."
        );
    }

    /* LITTLE THINGS */
    if (surprise.experience === "littlethings") {
        surprise.items.forEach((item, index) => {
            addReveal(`LITTLE THING ${index + 1}`, item);
        });
    }

    /* PUZZLE */
    if (surprise.experience === "puzzle") {
        addText(surprise.question, "interactive-question");

        const input = document.createElement("input");
        input.type = "text";
        input.className = "secret-answer-input";
        input.placeholder = "TYPE YOUR ANSWER...";
        input.maxLength = 20;
        input.setAttribute("aria-label", "Your puzzle answer");

        const result = document.createElement("p");
        result.className = "quiz-result";

        addButton("UNLOCK THE SECRET", () => {
            if (input.value.trim().toUpperCase() === surprise.answer) {
                result.textContent = surprise.reveal;
                result.classList.add("secret-revealed");
            } else {
                result.textContent = "Not quite! Think of the person this calendar is made for. ❤️";
            }
        });

        modalMessage.appendChild(input);
        modalMessage.appendChild(result);
    }

    /* FUTURE WISHLIST */
    if (surprise.experience === "future") {
        surprise.items.forEach((item, index) => {
            const moment = document.createElement("div");
            moment.className = "surprise-list-item";
            moment.textContent = `♡  ${item}`;
            modalMessage.appendChild(moment);
        });
    }

    /* SCRATCH-STYLE REVEAL */
    if (surprise.experience === "scratch") {
        addText("A hidden message is waiting underneath...");

        const scratch = document.createElement("div");
        scratch.className = "scratch-card";
        scratch.textContent = "✧  TAP TO REVEAL  ✧";
        scratch.setAttribute("role", "button");
        scratch.tabIndex = 0;

        const reveal = document.createElement("div");
        reveal.className = "secret-reveal hidden";
        reveal.textContent = surprise.reveal;

        function revealScratch() {
            scratch.classList.add("scratch-open");
            scratch.textContent = "THE SECRET HAS BEEN REVEALED";
            reveal.classList.remove("hidden");
            reveal.classList.add("secret-revealed");
        }

        scratch.addEventListener("click", revealScratch);
        scratch.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                revealScratch();
            }
        });

        modalMessage.appendChild(scratch);
        modalMessage.appendChild(reveal);
    }

    /* CHOOSE A PRESENT */
    if (surprise.experience === "gifts") {
        addText("Choose one little present. There's no wrong choice.");

        const giftArea = document.createElement("div");
        giftArea.className = "gift-options";

        const result = document.createElement("div");
        result.className = "secret-reveal hidden";

        surprise.gifts.forEach(gift => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "gift-option";
            button.textContent = `🎁 ${gift.name}`;

            button.addEventListener("click", () => {
                result.textContent = gift.message;
                result.classList.remove("hidden");
                result.classList.add("secret-revealed");

                giftArea.querySelectorAll("button").forEach(choice => {
                    choice.disabled = true;
                });
            });

            giftArea.appendChild(button);
        });

        modalMessage.appendChild(giftArea);
        modalMessage.appendChild(result);
    }

    /* FUNNY MOMENTS */
    if (surprise.experience === "funny") {
        surprise.items.forEach((item, index) => {
            addReveal(`MEMORY ${index + 1}`, item);
        });
    }

    /* ALICANTE */
    if (surprise.experience === "alicante") {
        const destination = document.createElement("div");
        destination.className = "alicante-scene";
        destination.textContent = "☀️  ALICANTE  🌊";
        modalMessage.appendChild(destination);

        surprise.items.forEach(item => {
            const stop = document.createElement("div");
            stop.className = "surprise-list-item";
            stop.textContent = `✦  ${item}`;
            modalMessage.appendChild(stop);
        });

        addReveal(
            "OUR LITTLE TRAVEL WISH",
            "One day, I want to stand beside you, look at that beautiful sea and be grateful that we finally get to experience the world together."
        );
    }

    /* RANDOM COMPLIMENT GENERATOR */
    if (surprise.experience === "complimentGenerator") {
        const result = document.createElement("div");
        result.className = "secret-reveal";
        result.textContent = "Tap below, pretty girl. ❤️";

        const button = addButton("GIVE ME ANOTHER REASON TO SMILE", () => {
            const randomIndex = Math.floor(Math.random() * surprise.items.length);
            result.textContent = surprise.items[randomIndex];
            result.classList.remove("secret-revealed");
            void result.offsetWidth;
            result.classList.add("secret-revealed");
        });

        modalMessage.appendChild(result);
    }

    /* BIRTHDAY FINALE */
    if (surprise.experience === "birthday") {
        const ornament = document.createElement("div");
        ornament.className = "birthday-ornament";
        ornament.textContent = "25  ✦  HAPPY 18TH BIRTHDAY  ✦  25";
        modalMessage.appendChild(ornament);

        addReveal(
            "OPEN YOUR BIRTHDAY MESSAGE",
            "To my meri jaan, my pretty bunny, my gorgeous angel: I hope this year is as lovely as the heart you carry. May you have countless reasons to laugh, endless moments of happiness and every bit of love you deserve. Happy birthday, princess. ❤️"
        );

        addReveal(
            "A LITTLE BIRTHDAY WISH",
            "May every dream you hold close find its way to you. May you always feel appreciated, safe, beautiful and loved."
        );

        addText("🎂  🌹  ✨  ❤️", "birthday-ornament");
    }

    /* STANDARD MESSAGE AT THE END */
    addText(surprise.message);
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
