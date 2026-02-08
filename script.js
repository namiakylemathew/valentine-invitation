// DOM Elements
let yesBtn = document.getElementById('yesBtn');
let noBtn = document.getElementById('noBtn');
const celebrationContainer = document.getElementById('celebrationContainer');
const celebrationHearts = document.getElementById('celebrationHearts');
const restartBtn = document.getElementById('restartBtn');
const heartsContainer = document.getElementById('heartsContainer');
const shareBtn = document.getElementById('shareBtn');

// Configuration
const noButtonTexts = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again 😢",
    "Last chance...",
    "Yes"
];

const romanticQuotes = [
    "Love is when the other person's happiness is more important than your own.",
    "You know you're in love when you can't fall asleep because reality is finally better than your dreams.",
    "The best thing to hold onto in life is each other.",
    "I love you not only for what you are, but for what I am when I am with you.",
    "Love is composed of a single soul inhabiting two bodies."
];

// State variables
let noClickCount = 0;
let yesBtnSize = 1;
let celebrationActive = false;
let originalNoBtn = null;

// Initialize the page
function init() {
    createFloatingHearts();
    setupEventListeners();
    updateFooterQuote();
    
    // Store original no button reference
    originalNoBtn = noBtn.cloneNode(true);
    
    // Add CSS for animations
    addAnimationsCSS();
}

// Add CSS for animations
function addAnimationsCSS() {
    const style = document.createElement('style');
    style.textContent = `
        .pulse {
            animation: pulse-animation 0.3s ease;
        }
        
        @keyframes pulse-animation {
            0% { transform: scale(var(--current-scale, 1)); }
            50% { transform: scale(calc(var(--current-scale, 1) * 1.1)); }
            100% { transform: scale(var(--current-scale, 1)); }
        }
        
        .heartbeat {
            animation: heartbeat 1.5s infinite;
        }
        
        @keyframes heartbeat {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
    `;
    document.head.appendChild(style);
}

// Create animated floating hearts in background
function createFloatingHearts() {
    // Clear existing hearts
    heartsContainer.innerHTML = '';
    
    // Number of hearts based on screen size
    const heartCount = Math.floor(window.innerWidth / 20);
    
    for (let i = 0; i < heartCount; i++) {
        createHeart(i);
    }
}

// Create a single floating heart
function createHeart(index) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Random position and size
    const size = Math.random() * 15 + 10;
    const left = Math.random() * 100;
    const delay = Math.random() * 15;
    const duration = Math.random() * 10 + 15;
    
    // Apply random properties
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.left = `${left}vw`;
    heart.style.animationDelay = `${delay}s`;
    heart.style.animationDuration = `${duration}s`;
    
    // Random color variation
    const colorVariation = Math.random() * 30;
    const r = 255;
    const g = 105 - colorVariation;
    const b = 180 - colorVariation;
    heart.style.backgroundColor = `rgba(${r}, ${g}, ${b}, 0.7)`;
    
    // Create pseudo-elements
    const before = document.createElement('div');
    before.style.position = 'absolute';
    before.style.width = `${size}px`;
    before.style.height = `${size}px`;
    before.style.backgroundColor = `rgba(${r}, ${g}, ${b}, 0.7)`;
    before.style.borderRadius = '50%';
    before.style.top = `-${size/2}px`;
    before.style.left = '0';
    
    const after = document.createElement('div');
    after.style.position = 'absolute';
    after.style.width = `${size}px`;
    after.style.height = `${size}px`;
    after.style.backgroundColor = `rgba(${r}, ${g}, ${b}, 0.7)`;
    after.style.borderRadius = '50%';
    after.style.top = '0';
    after.style.left = `-${size/2}px`;
    
    heart.appendChild(before);
    heart.appendChild(after);
    
    heartsContainer.appendChild(heart);
    
    // Remove heart after animation completes and create a new one
    setTimeout(() => {
        if (heart.parentNode) {
            heart.remove();
        }
        createHeart(index);
    }, (delay + duration) * 1000);
}

// Set up event listeners
function setupEventListeners() {
    // Yes button click - show celebration
    yesBtn.addEventListener('click', handleYesClick);
    
    // No button click - cycle through texts and grow Yes button
    noBtn.addEventListener('click', handleNoClick);
    
    // Restart button click - reset to initial state
    restartBtn.addEventListener('click', handleRestartClick);
    
    // Share button click
    shareBtn.addEventListener('click', handleShareClick);
    
    // Add hover effect to No button
    noBtn.addEventListener('mouseover', moveNoButton);
}

// Handle Yes button click
function handleYesClick() {
    if (celebrationActive) return;
    celebrationActive = true;
    
    // Show celebration container
    celebrationContainer.style.display = 'flex';
    
    // Create celebration heart explosion
    createCelebrationHearts();
    
    // Hide the main card
    document.querySelector('.card').style.display = 'none';
    document.querySelector('.footer').style.display = 'none';
}

// Handle No button click
function handleNoClick() {
    // Update No button text
    noBtn.querySelector('.btn-text').textContent = noButtonTexts[noClickCount % noButtonTexts.length];
    
    // Make Yes button bigger
    yesBtnSize += 0.3;
    yesBtn.style.transform = `scale(${yesBtnSize})`;
    yesBtn.style.setProperty('--current-scale', yesBtnSize);
    
    // Add animation effect
    yesBtn.classList.add('pulse');
    setTimeout(() => {
        yesBtn.classList.remove('pulse');
    }, 300);
    
    // If we've cycled through all texts, change No button to Yes behavior
    if (noClickCount >= noButtonTexts.length - 1) {
        // Change No button to look like Yes button
        noBtn.style.background = 'linear-gradient(to right, #ff6b8b, #ff4d6d)';
        noBtn.innerHTML = '<span class="btn-text">Yes!</span><i class="fas fa-heart btn-icon"></i>';
        
        // Remove hover effect
        noBtn.removeEventListener('mouseover', moveNoButton);
        
        // Change to Yes behavior
        noBtn.addEventListener('click', handleYesClick);
        
        return;
    }
    
    noClickCount++;
}

// Move No button randomly on hover
function moveNoButton() {
    // Only move if not on the last option
    if (noClickCount < noButtonTexts.length - 1) {
        const x = Math.random() * 100 - 50;
        const y = Math.random() * 100 - 50;
        
        noBtn.style.transform = `translate(${x}px, ${y}px)`;
        
        // Reset position after a delay
        setTimeout(() => {
            if (noBtn && noBtn.style) {
                noBtn.style.transform = 'translate(0, 0)';
            }
        }, 500);
    }
}

// Create celebration hearts explosion
function createCelebrationHearts() {
    // Clear any existing hearts
    celebrationHearts.innerHTML = '';
    
    // Create celebration container for floating hearts
    const heartContainer = document.createElement('div');
    heartContainer.style.position = 'absolute';
    heartContainer.style.top = '0';
    heartContainer.style.left = '0';
    heartContainer.style.width = '100%';
    heartContainer.style.height = '100%';
    heartContainer.style.pointerEvents = 'none';
    heartContainer.style.zIndex = '1002';
    heartContainer.style.overflow = 'hidden';
    
    celebrationContainer.appendChild(heartContainer);
    
    // Create hearts that float upward from the bottom
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createCelebrationHeart(heartContainer, i);
        }, i * 150);
    }
    
    // Create a ring of hearts around the message
    createHeartRing();
    
    // Create more hearts periodically
    const heartInterval = setInterval(() => {
        for (let i = 0; i < 3; i++) {
            createCelebrationHeart(heartContainer, i);
        }
    }, 1000);
    
    // Stop creating hearts after 8 seconds
    setTimeout(() => {
        clearInterval(heartInterval);
    }, 8000);
}

// Create a single celebration heart
function createCelebrationHeart(container, index) {
    const heart = document.createElement('div');
    heart.classList.add('celebration-heart');
    
    // Random properties
    const size = Math.random() * 25 + 15;
    const startLeft = Math.random() * 80 + 10; // Keep within 10-90% range
    const colorVal = Math.floor(Math.random() * 60);
    
    // Apply styles
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.backgroundColor = `rgb(255, ${105 - colorVal}, ${180 - colorVal})`;
    heart.style.position = 'absolute';
    heart.style.left = `${startLeft}%`;
    heart.style.bottom = `-50px`;
    
    container.appendChild(heart);
    
    // Animate the heart floating upward
    const duration = Math.random() * 3 + 3;
    const endLeft = startLeft + (Math.random() * 20 - 10);
    
    const animation = heart.animate([
        { 
            transform: 'rotate(45deg)',
            bottom: '-50px',
            left: `${startLeft}%`,
            opacity: 1
        },
        { 
            transform: 'rotate(45deg)',
            bottom: '80%',
            left: `${endLeft}%`,
            opacity: 0.7
        },
        { 
            transform: 'rotate(45deg)',
            bottom: '100%',
            left: `${endLeft}%`,
            opacity: 0
        }
    ], {
        duration: duration * 1000,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    // Remove heart after animation
    animation.onfinish = () => {
        if (heart.parentNode) {
            heart.remove();
        }
    };
}

// Create a ring of hearts around the celebration message
function createHeartRing() {
    const messageContainer = document.querySelector('.celebration-content');
    const centerX = messageContainer.offsetWidth / 2;
    const centerY = messageContainer.offsetHeight / 2;
    const radius = Math.min(centerX, centerY) + 60;
    
    // Create 8 hearts in a circle
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const angle = (i / 8) * 2 * Math.PI;
            const x = centerX + radius * Math.cos(angle) - 20;
            const y = centerY + radius * Math.sin(angle) - 20;
            
            const heart = document.createElement('div');
            heart.classList.add('ring-heart');
            
            // Apply styles
            heart.style.width = '40px';
            heart.style.height = '40px';
            heart.style.backgroundColor = `rgb(255, ${105 - (i * 5)}, ${180 - (i * 5)})`;
            heart.style.position = 'absolute';
            heart.style.left = `${x}px`;
            heart.style.top = `${y}px`;
            heart.style.zIndex = '1000';
            heart.style.animation = `heartbeat-ring 1.5s infinite ${i * 0.1}s`;
            
            celebrationHearts.appendChild(heart);
            
            // Remove after 10 seconds
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.remove();
                }
            }, 10000);
        }, i * 200);
    }
}

// Handle share button click
function handleShareClick() {
    const shareData = {
        title: 'Will You Be My Valentine? ❤️',
        text: 'I created a special Valentine\'s Day invitation just for you!',
        url: window.location.href
    };
    
    if (navigator.share) {
        // Use Web Share API if available
        navigator.share(shareData)
            .then(() => console.log('Successfully shared'))
            .catch(error => console.log('Error sharing:', error));
    } else {
        // Fallback to clipboard
        navigator.clipboard.writeText(shareData.url)
            .then(() => {
                alert('Link copied to clipboard! Share it with your loved one.');
            })
            .catch(err => {
                console.error('Failed to copy: ', err);
                alert('Please copy the URL manually: ' + shareData.url);
            });
    }
}

// Handle restart button click
function handleRestartClick() {
    celebrationActive = false;
    
    // Reset state variables
    noClickCount = 0;
    yesBtnSize = 1;
    
    // Reset Yes button
    const newYesBtn = yesBtn.cloneNode(true);
    newYesBtn.id = 'yesBtn';
    newYesBtn.style.transform = 'scale(1)';
    newYesBtn.style.removeProperty('--current-scale');
    newYesBtn.innerHTML = '<span class="btn-text">Yes, Absolutely!</span><i class="fas fa-heart btn-icon"></i>';
    yesBtn.parentNode.replaceChild(newYesBtn, yesBtn);
    
    // Reset No button to original state
    const newNoBtn = originalNoBtn.cloneNode(true);
    newNoBtn.id = 'noBtn';
    newNoBtn.style.background = 'linear-gradient(to right, #a0a0a0, #808080)';
    newNoBtn.style.transform = 'translate(0, 0)';
    noBtn.parentNode.replaceChild(newNoBtn, noBtn);
    
    // Update DOM references
    yesBtn = document.getElementById('yesBtn');
    noBtn = document.getElementById('noBtn');
    
    // Hide celebration and show card
    celebrationContainer.style.display = 'none';
    document.querySelector('.card').style.display = 'block';
    document.querySelector('.footer').style.display = 'block';
    
    // Remove celebration hearts
    const hearts = document.querySelectorAll('.celebration-heart, .ring-heart');
    hearts.forEach(heart => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    });
    
    // Remove heart container if it exists
    const heartContainer = celebrationContainer.querySelector('div[style*="position: absolute"]');
    if (heartContainer) {
        heartContainer.remove();
    }
    
    // Clear celebration hearts container
    celebrationHearts.innerHTML = '';
    
    // Re-setup event listeners
    setupEventListeners();
    
    // Update footer quote
    updateFooterQuote();
}

// Update footer with random romantic quote
function updateFooterQuote() {
    const randomIndex = Math.floor(Math.random() * romanticQuotes.length);
    document.querySelector('.footer-quote').textContent = `"${romanticQuotes[randomIndex]}"`;
}

// Initialize the page when loaded
document.addEventListener('DOMContentLoaded', init);

// Responsive adjustments on resize
window.addEventListener('resize', () => {
    // Clear existing hearts and recreate based on new screen size
    heartsContainer.innerHTML = '';
    createFloatingHearts();
});