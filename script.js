// Initialize variables
let correctRose = Math.floor(Math.random() * 3) + 1;
let attempts = 0;

// Photo Modal Functions
function openPhotoModal(src) {
    const modal = document.getElementById('photoModal');
    const modalImg = document.getElementById('modalImage');
    modal.classList.add('active');
    modalImg.src = src;
    createSparkles();
}

function closePhotoModal() {
    document.getElementById('photoModal').classList.remove('active');
}

// Screen Navigation
function goToScreen(screenNumber) {
    // Hide all screens
    for (let i = 1; i <= 5; i++) {
        document.getElementById('screen' + i).classList.add('hidden');
    }
    // Show target screen
    document.getElementById('screen' + screenNumber).classList.remove('hidden');
    
    // Scroll to top of the page
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Add sparkle effect
    createSparkles();
}

// Rose Picking Game
function pickRose(roseNumber) {
    const messageDiv = document.getElementById('roseMessage');
    attempts++;

    if (roseNumber === correctRose) {
        messageDiv.textContent = 'Success! 💖 Opening letter...';
        messageDiv.style.color = '#2d8659';
        createSparkles();
        setTimeout(() => goToScreen(4), 1500);
    } else {
        messageDiv.textContent = 'Try another rose! 🌹';
        messageDiv.style.color = '#c44569';
    }
}

// Replay Function
function replay() {
    correctRose = Math.floor(Math.random() * 3) + 1;
    attempts = 0;
    noClickCount = 0;
    yesButtonSize = 1;
    document.getElementById('roseMessage').textContent = '';
    document.getElementById('response').textContent = '';
    
    // Reset buttons
    const yesButton = document.getElementById('yesButton');
    const noButton = document.getElementById('noButton');
    if (yesButton) {
        yesButton.style.display = 'inline-block';
        yesButton.style.transform = 'scale(1)';
    }
    if (noButton) {
        noButton.style.display = 'inline-block';
    }
    
    goToScreen(1);
}

// Valentine Response Functions
let noClickCount = 0;
let yesButtonSize = 1;

const noMessages = [
    "😢 Are you sure? Think again!",
    "💔 Really? But we're perfect together!",
    "🥺 Please reconsider... I love you so much!",
    "😭 My heart is breaking... one more chance?",
    "💕 The Yes button is getting bigger... just click it!",
    "🌹 Come on, you know you want to say yes!",
    "💖 I'll keep asking until you say yes!",
    "😊 Just click Yes already! Look how big it is!"
];

function showYesResponse() {
    const responseDiv = document.getElementById('response');
    responseDiv.textContent = '💖 Forever and always! You are my everything, my love, my life! I promise to cherish you every single day! 💕✨';
    responseDiv.style.display = 'block';
    
    // Hide buttons after yes
    document.getElementById('yesButton').style.display = 'none';
    document.getElementById('noButton').style.display = 'none';
    
    createSparkles();
    createSparkles();
    createSparkles();
}

function showNoResponse() {
    const responseDiv = document.getElementById('response');
    const yesButton = document.getElementById('yesButton');
    
    console.log('No clicked! Current size:', yesButtonSize); // Debug
    
    // Show message based on click count
    if (noClickCount < noMessages.length) {
        responseDiv.textContent = noMessages[noClickCount];
    } else {
        responseDiv.textContent = "😅 Okay, I'll keep waiting... but the Yes button is HUGE now!";
    }
    
    responseDiv.style.display = 'block';
    
    // Make Yes button HUGE - grows dramatically to overlap No button
    noClickCount++;
    yesButtonSize += 0.1; // Massive growth!
    
    console.log('New size:', yesButtonSize); // Debug
    
    // IMPORTANT: Remove animation that interferes with scaling
    yesButton.style.animation = 'none';
    yesButton.style.transform = `scale(${yesButtonSize})`;
    yesButton.style.transition = 'transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    yesButton.style.zIndex = '1000';
    yesButton.style.position = 'relative';
    
    // Add shake animation to response
    responseDiv.style.animation = 'none';
    setTimeout(() => {
        responseDiv.style.animation = 'slideIn 0.5s ease';
    }, 10);
    
    createSparkles();
}

// Sparkle Effect
function createSparkles() {
    const container = document.querySelector('.container');
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            container.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 1000);
        }, i * 100);
    }
}

// Prevent modal from closing when clicking the image
document.addEventListener('DOMContentLoaded', function() {
    const modalImg = document.getElementById('modalImage');
    if (modalImg) {
        modalImg.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
});