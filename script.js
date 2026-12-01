console.log("Memory Website Loaded ❤️");

// Photo Gallery

const photos = [
    "images/photo1.jpg",
    "images/photo2.png",
    "images/photo3.jpeg"
];

let currentPhoto = 0;
const galleryImage = document.getElementById("galleryImage");
const photoCount = document.getElementById("photoCount");

const nextButton = document.getElementById("nextButton");
const prevButton = document.getElementById("prevButton");

// Update Gallery

function updateGallery() {

    galleryImage.src = photos[currentPhoto];

    photoCount.innerText =
        "Photo " + (currentPhoto + 1) +
        " of " + photos.length;

    const galleryDots = document.getElementById("galleryDots");

    galleryDots.innerHTML = "";

    photos.forEach(function(photo, index) {

        const dot = document.createElement("span");

        dot.classList.add("gallery-dot");

        if (index === currentPhoto) {
            dot.classList.add("active");
        }

        dot.addEventListener("click", function() {
            currentPhoto = index;
            updateGallery();
        });

        galleryDots.appendChild(dot);

    });

}

// Next Button

nextButton.addEventListener("click", function() {

    currentPhoto++;

    if (currentPhoto >= photos.length) {
        currentPhoto = 0;
    }

    updateGallery();

});

// Previous Button

prevButton.addEventListener("click", function() {

    currentPhoto--;

    if (currentPhoto < 0) {
        currentPhoto = photos.length - 1;
    }

    updateGallery();

});

// Love Letter

const letterButton = document.getElementById("letterButton");
const letterContent = document.getElementById("letterContent");

letterButton.addEventListener("click", function() {

    if (letterContent.style.display === "block") {

        letterContent.style.display = "none";
        letterButton.innerText = "Open Letter";

    } else {

        letterContent.style.display = "block";
        letterButton.innerText = "Close Letter ❤️";

    }

});

console.log("JavaScript Connected Successfully!");


// Dynamic Countdown

const timeLeft = document.getElementById("timeLeft");
const datePicker = document.getElementById("specialDatePicker");

let countdownInterval;

function updateCountdown() {

    if (!datePicker.value) {
        timeLeft.innerText = "Please select a date ❤️";
        return;
    }

    const targetDate = new Date(
        datePicker.value + "T00:00:00"
    ).getTime();

    const now = new Date().getTime();

    const difference = targetDate - now;

    if (difference <= 0) {
        timeLeft.innerText = "Your Special Day is Here! ❤️";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    timeLeft.innerText =
        days + " Days : " +
        hours + " Hours : " +
        minutes + " Minutes : " +
        seconds + " Seconds";

countdownInterval = setInterval(updateCountdown, 1000);

updateCountdown();

}

// Special Date Calendar

const selectedDateText = document.getElementById("selectedDate");

datePicker.addEventListener("change", function() {

    const selectedDate = new Date(
        datePicker.value + "T00:00:00"
    );

    selectedDateText.innerText =
        "Your selected date: " +
        selectedDate.toLocaleDateString("en-GB");

    updateCountdown();

});





// QR Code Generator

const generateQRButton = document.getElementById("generateQR");
const websiteURL = document.getElementById("websiteURL");
const qrResult = document.getElementById("qrResult");

generateQRButton.addEventListener("click", function() {

    const link = websiteURL.value.trim();

    if (!link.startsWith("https://") &&
        !link.startsWith("http://")) {

        alert("Please enter a valid URL!");
        return;
    }

    if (typeof QRCode === "undefined") {
        alert("QR Library is not loaded! Check your internet.");
        return;
    }

    qrResult.innerHTML = "";

    new QRCode(qrResult, {
        text: link,
        width: 200,
        height: 200
    });

    console.log("QR Code Generated!");

});
const giftBox = document.getElementById("giftBox");
const surpriseMessage = document.getElementById("surpriseMessage");

giftBox.addEventListener("click", function() {

    surpriseMessage.style.display = "block";

    giftBox.innerText = "💙";

});
const heartContainer = document.getElementById("heartContainer");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerText = "🌸";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    heart.style.animationDuration = (3 + Math.random() * 4) + "s";

    heartContainer.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 400);



const themeButton = document.getElementById("themeButton");

function applySavedTheme(theme) {
  document.body.classList.toggle("dark-mode", theme === "dark");

  themeButton.innerText =
    theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
}

const savedTheme = localStorage.getItem("savedTheme") || "light";

applySavedTheme(savedTheme);

themeButton.addEventListener("click", function() {
  const isDark = document.body.classList.toggle("dark-mode");

  const newTheme = isDark ? "dark" : "light";

  localStorage.setItem("savedTheme", newTheme);

  applySavedTheme(newTheme);
});








const typingText = document.getElementById("typingText");

const messages = [
    "You make life beautiful 🌸",
    "You make my world beautiful!❤️",
    "Stay happy always ✨"
];

let messageIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentMessage = messages[messageIndex];

    if (isDeleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.innerText = currentMessage.substring(0, characterIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && characterIndex === currentMessage.length) {
        speed = 1500;
        isDeleting = true;
    }

    else if (isDeleting && characterIndex === 0) {
        isDeleting = false;

        messageIndex++;

        if (messageIndex >= messages.length) {
            messageIndex = 0;
        }

        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
const secretPassword = document.getElementById("secretPassword");
const unlockButton = document.getElementById("unlockButton");
const secretMessage = document.getElementById("secretMessage");
const errorMessage = document.getElementById("errorMessage");

const correctPassword = "####";

unlockButton.addEventListener("click", function() {

    if (secretPassword.value === correctPassword) {

        secretMessage.style.display = "block";
        errorMessage.innerText = "";

    } else {

        errorMessage.innerText = "Wrong Password! Try Again.";

    }

});
const celebrateButton = document.getElementById("celebrateButton");
const confettiContainer = document.getElementById("confettiContainer");

celebrateButton.addEventListener("click", function() {

    for (let i = 0; i < 80; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.backgroundColor =
            ["#ff4f81", "#ffd700", "#00c9a7", "#8a5cff"][
                Math.floor(Math.random() * 4)
            ];

        confetti.style.animationDelay = Math.random() * 2 + "s";

        confettiContainer.appendChild(confetti);

        setTimeout(function() {
            confetti.remove();
        }, 5000);
    }

});
window.addEventListener("load", function() {

    const loader = document.getElementById("loader");

    setTimeout(function() {

        loader.style.display = "none";

    }, 2000);

});
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    revealElements.forEach(function(element) {

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();



document.addEventListener("DOMContentLoaded", function() {

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeLightbox = document.getElementById("closeLightbox");
    const galleryImage = document.getElementById("galleryImage");

    if (galleryImage && lightbox && lightboxImage && closeLightbox) {

        galleryImage.addEventListener("click", function() {
            lightboxImage.src = galleryImage.src;
            lightbox.style.display = "flex";
        });

        closeLightbox.addEventListener("click", function() {
            lightbox.style.display = "none";
        });

        lightbox.addEventListener("click", function(event) {
            if (event.target === lightbox) {
                lightbox.style.display = "none";
            }
        });

    }

});
document.addEventListener("DOMContentLoaded", function() {

    const menuButton = document.getElementById("menuButton");
    const navLinks = document.getElementById("navLinks");

    if (menuButton && navLinks) {
        menuButton.addEventListener("click", function() {
            navLinks.classList.toggle("show");
        });
    }

});

document.addEventListener("DOMContentLoaded", function() {

    const backToTop = document.getElementById("backToTop");

    if (!backToTop) {
        console.log("Back to Top button not found!");
        return;
    }

    window.addEventListener("scroll", function() {

        if (window.scrollY > 300) {
            backToTop.style.display = "flex";
        } else {
            backToTop.style.display = "none";
        }

    });

    backToTop.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});






document.addEventListener("click", function(event) {

    const ripple = document.createElement("div");

    ripple.classList.add("ripple");

    ripple.style.left = event.clientX + "px";
    ripple.style.top = event.clientY + "px";

    document.body.appendChild(ripple);

    setTimeout(function() {
        ripple.remove();
    }, 600);

});






document.addEventListener("click", function(event) {
  const heart = document.createElement("div");

  heart.classList.add("trail-heart");
  heart.innerText = "❤️";

  heart.style.left = event.clientX + "px";
  heart.style.top = event.clientY + "px";

  document.body.appendChild(heart);

  setTimeout(function() {
    heart.remove();
  }, 1000);
});






const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", function() {
  const scrollTop = window.scrollY;

  const pageHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = (scrollTop / pageHeight) * 100;

  scrollProgress.style.width = progress + "%";
});






const toast = document.getElementById("toast");

function showToast(message) {
  toast.innerText = message;
  toast.classList.remove("show");

  void toast.offsetWidth;

  toast.classList.add("show");
}

document.getElementById("celebrateButton").addEventListener("click", function() {
  showToast("You are amazing! ❤️");
});





// Random Love Message Generator

const loveMessages = [
  "You make every day special! ❤️",
  "You are a beautiful part of my world! 🌸",
  "Every memory is precious! 💗",
  "Keep smiling and shining! ✨",
  "Life is better with beautiful memories! 🥰"
];

const messageButton = document.getElementById("messageButton");
const loveMessage = document.getElementById("loveMessage");

messageButton.addEventListener("click", function() {

  const randomIndex = Math.floor(
    Math.random() * loveMessages.length
  );

  loveMessage.innerText = loveMessages[randomIndex];

});




const calculateButton = document.getElementById("calculateButton");

calculateButton.addEventListener("click", function() {

    const nameOne = document.getElementById("nameOne").value.trim();
    const nameTwo = document.getElementById("nameTwo").value.trim();

    const loveResult = document.getElementById("loveResult");

    if (nameOne === "" || nameTwo === "") {
        loveResult.innerText = "Please enter both names! ❤️";
        return;
    }

    const score = Math.floor(Math.random() * 101);

    loveResult.innerText =
        nameOne + " + " + nameTwo + " = " + score + "% ❤️";

});






const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value;

    formStatus.innerText =
        "Thank you, " + name + "! Your form is ready. ❤️";

    contactForm.reset();

});



const settingsButton = document.getElementById("settingsButton");
const settingsPanel = document.getElementById("settingsPanel");
const closeSettings = document.getElementById("closeSettings");

const settingsOverlay = document.getElementById("settingsOverlay");

settingsButton.addEventListener("click", function() {
  settingsPanel.style.display = "block";
  settingsOverlay.style.display = "block";
});

closeSettings.addEventListener("click", function() {
  settingsPanel.style.display = "none";
  settingsOverlay.style.display = "none";
});

settingsOverlay.addEventListener("click", function() {
  settingsPanel.style.display = "none";
  settingsOverlay.style.display = "none";
});;






// Font Size Controller

const smallFont = document.getElementById("smallFont");
const normalFont = document.getElementById("normalFont");
const largeFont = document.getElementById("largeFont");

smallFont.addEventListener("click", function() {
  saveFontChoice("14px");
});

normalFont.addEventListener("click", function() {
  saveFontChoice("16px");
});

largeFont.addEventListener("click", function() {
  saveFontChoice("20px");
});



// Save font size
function saveFontChoice(size) {
  document.body.style.fontSize = size;
  localStorage.setItem("savedFontSize", size);
}

// Load saved font size
const savedFontChoice = localStorage.getItem("savedFontSize");

if (savedFontChoice) {
  document.body.style.fontSize = savedFontChoice;
}