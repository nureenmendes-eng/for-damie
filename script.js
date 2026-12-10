// GET WEBSITE ELEMENTS
const beginButton = document.getElementById("begin-button");
const letterSection = document.getElementById("letter");
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter-paper");
const closeButton = document.getElementById("close-letter");

// FLOATING STARS
function createFloatingStars() {
  const symbols = ["✧", "✦", "⋆", "✩", "·"];

  for (let i = 0; i < 28; i++) {
    const star = document.createElement("span");

    star.className = "floating-star";
    star.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";

    star.style.fontSize =
      (10 + Math.random() * 13) + "px";

    star.style.animationDuration =
      (3 + Math.random() * 5) + "s";

    star.style.animationDelay =
      Math.random() * 5 + "s";

    document.body.appendChild(star);
  }
}

// START THE STARS
createFloatingStars();

// STREAMER CELEBRATION
function createStreamers() {
  const colors = [
    "#c98f91",
    "#e5c9a8",
    "#a8b5a0",
    "#a6b7c9",
    "#d8b6a0"
  ];

  for (let i = 0; i < 70; i++) {
    const streamer = document.createElement("span");

    streamer.className = "streamer";
    streamer.style.left = Math.random() * 100 + "vw";

    streamer.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    streamer.style.animationDelay =
      Math.random() * 0.8 + "s";

    streamer.style.animationDuration =
      (2 + Math.random() * 2) + "s";

    document.body.appendChild(streamer);

    setTimeout(() => streamer.remove(), 5000);
  }
}

// FIRST BUTTON: REVEAL ENVELOPE
beginButton.addEventListener("click", () => {
  createStreamers();

  letterSection.hidden = false;

  letterSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

// SECOND BUTTON: OPEN ENVELOPE
envelope.addEventListener("click", () => {
  envelope.classList.add("open");

  setTimeout(() => {
    letter.hidden = false;

    letter.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 350);
});

// CLOSE THE LETTER
closeButton.addEventListener("click", () => {
  letter.hidden = true;
  envelope.classList.remove("open");

  envelope.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});
const sixMemoryPhotos = [
  { src: "baby.jpg", caption: "baby ♡" },
  { src: "biker.jpg", caption: "biker ♡" },
  { src: "happy.jpg", caption: "happy ♡" },
  { src: "rockstar.jpg", caption: "rockstar ♡" },
  { src: "smart.jpg", caption: "smart ♡" },
  { src: "nerdy.jpg", caption: "nerdy ♡" }
];

function openSixMemory(index) {
  const photo = sixMemoryPhotos[index];

  document.getElementById("sixMemoryImage").src = photo.src;
  document.getElementById("sixMemoryCaption").textContent = photo.caption;
  document.getElementById("sixMemoryPopup").classList.add("show");
}

function closeSixMemory() {
  document.getElementById("sixMemoryPopup").classList.remove("show");
}