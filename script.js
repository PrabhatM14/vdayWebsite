const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const popup = document.getElementById('popup');

let jumpCount = 0;
const MAX_JUMPS = 40;
let noButtonActive = true;

// "Yes" button click handler
yesBtn.addEventListener('click', () => {
    // Redirect to the personalized message page
    window.location.href = 'message.html';
});

// Track mouse position to make "No" button run away
document.addEventListener('mousemove', (e) => {
    if (!noButtonActive) return;

    const noRect = noBtn.getBoundingClientRect();
    const noX = noRect.left + noRect.width / 2;
    const noY = noRect.top + noRect.height / 2;

    // Calculate distance between cursor and "No" button
    const distance = Math.sqrt(
        Math.pow(e.clientX - noX, 2) + Math.pow(e.clientY - noY, 2)
    );

    // If cursor is within 100px of the button, make it jump away
    if (distance < 100) {
        jumpNoButton();
    }
});

// Function to randomly move the "No" button
function jumpNoButton() {
    if (jumpCount >= MAX_JUMPS) {
        return; // Don't jump anymore after max jumps
    }

    jumpCount++;

    // Add jumping animation
    noBtn.classList.add('jumping');
    setTimeout(() => {
        noBtn.classList.remove('jumping');
    }, 400);

    // Generate random position
    const randomX = Math.random() * (window.innerWidth - 150);
    const randomY = Math.random() * (window.innerHeight - 80);

    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';

    // After 5 jumps, hide the button and show popup
    if (jumpCount >= MAX_JUMPS) {
        setTimeout(() => {
            noButtonActive = false;
            noBtn.classList.add('disabled');
            popup.classList.add('show');
        }, 400);
    }
}

// Close popup and focus on "Yes" button when user clicks elsewhere
popup.addEventListener('click', (e) => {
    if (e.target === popup) {
        popup.classList.remove('show');
    }
});

// Optional: Allow closing popup by clicking outside
document.addEventListener('click', (e) => {
    if (popup.classList.contains('show') && e.target !== popup && !popup.contains(e.target)) {
        popup.classList.remove('show');
    }
});
