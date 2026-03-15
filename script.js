function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    
    // You can mix up the emojis if she likes specific ones!
    const emojis = ['❤️', '💖', '✨', '💕'];
    heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    // Randomize position, size, and speed
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 4 + 's'; // Between 4 and 7 seconds
    heart.style.fontSize = Math.random() * 15 + 10 + 'px'; // Between 10px and 25px

    document.body.appendChild(heart);

    // Clean up the hearts after they float off screen so the browser doesn't lag
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Generate a new heart every 400 milliseconds
setInterval(createHeart, 400);

/* --- FEATURE 1: Glowing Mouse Trail --- */
document.addEventListener('mousemove', function(e) {
    const trail = document.createElement('div');
    trail.className = 'mouse-trail';
    
    // Position the trail exactly where the mouse is
    trail.style.left = e.pageX + 'px';
    trail.style.top = e.pageY + 'px';
    
    document.body.appendChild(trail);
    
    // Remove the trail dot after a short time so it looks like a disappearing line
    setTimeout(() => { 
        trail.remove(); 
    }, 400); 
});

/* --- FEATURE 2: Secret Typewriter Message --- */
// Customize this message for her!
const loveMessage = "Counting the seconds isn't about how long it's been—it's a reminder of how much longer I get to love you"; 

const messageBox = document.getElementById('secret-message');
const clickableHeart = document.querySelector('.heart-svg');
let charIndex = 0;
let isTyping = false;

// When she clicks the glowing heart...
clickableHeart.addEventListener('click', () => {
    if (!isTyping && charIndex === 0) { 
        isTyping = true;
        messageBox.classList.remove('hidden');
        typeWriter();
    }
});

function typeWriter() {
    if (charIndex < loveMessage.length) {
        messageBox.innerHTML += loveMessage.charAt(charIndex);
        charIndex++;
        // Speed of the typing (50ms per letter)
        setTimeout(typeWriter, 50); 
    }
}

/* --- FEATURE 3: The Polaroid Reveal (Update your existing typeWriter function) --- */
// Find your existing typeWriter function and update it to look like this:
function typeWriter() {
    if (charIndex < loveMessage.length) {
        messageBox.innerHTML += loveMessage.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 50); 
    } else {
        // NEW: Reveal the polaroid when typing is totally finished!
        setTimeout(() => {
            document.getElementById('polaroid').style.display = 'block';
        }, 500);
    }
}

/* --- FEATURE 4: Interactive "Connected by Fate" Lines --- */
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];
// Track global mouse position for the canvas
let mouse = { x: null, y: null, radius: 150 };

window.addEventListener('mousemove', function(event) {
    mouse.x = event.x;
    mouse.y = event.y;
});

class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }
    // Draw individual dot
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = '#ffb3c6';
        ctx.fill();
    }
    // Move dots and bounce off edges
    update() {
        if (this.x > canvas.width || this.x < 0) this.directionX = -this.directionX;
        if (this.y > canvas.height || this.y < 0) this.directionY = -this.directionY;
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
    }
}

// Create the particle network
function init() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 9000;
    for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 2) + 1;
        let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 2) - 1;
        let directionY = (Math.random() * 2) - 1;
        particlesArray.push(new Particle(x, y, directionX, directionY, size, '#ffb3c6'));
    }
}

// Draw the glowing lines between dots and the mouse
function connect() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) + 
                           ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
            
            // Connect particles to each other
            if (distance < (canvas.width / 7) * (canvas.height / 7)) {
                opacityValue = 1 - (distance / 10000);
                ctx.strokeStyle = 'rgba(255, 0, 85, ' + opacityValue + ')';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
        
        // Connect particles to the mouse cursor
        let mouseDistance = ((particlesArray[a].x - mouse.x) * (particlesArray[a].x - mouse.x)) + 
                            ((particlesArray[a].y - mouse.y) * (particlesArray[a].y - mouse.y));
        if (mouseDistance < 20000) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)'; // Bright white line to mouse
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
        }
    }
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connect();
}

// Handle window resizing
window.addEventListener('resize', function() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    init();
});

init();
animate();

/* --- FEATURE 5: Hidden Background Music --- */
// Update your existing clickableHeart.addEventListener block to include playing music:
const bgMusic = document.getElementById('bg-music');

clickableHeart.addEventListener('click', () => {
    if (!isTyping && charIndex === 0) { 
        isTyping = true;
        messageBox.classList.remove('hidden');
        
        // Play the music when she clicks the heart!
        bgMusic.volume = 0.5; // Set volume to 50%
        bgMusic.play().catch(e => console.log("Audio autoplay blocked until interaction."));

        typeWriter();
    }
});

/* --- FEATURE 6: 3D Interactive Polaroid Tilt --- */
const polaroidEl = document.getElementById('polaroid');

polaroidEl.addEventListener('mousemove', (e) => {
    // Get the exact center of the polaroid
    const rect = polaroidEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate how far the mouse is from the center (creates the tilt angle)
    const rotateX = ((y - centerY) / centerY) * -15; // Max 15 degree tilt up/down
    const rotateY = ((x - centerX) / centerX) * 15;  // Max 15 degree tilt left/right
    
    polaroidEl.style.transition = 'none'; // Remove CSS transition for instant tracking
    polaroidEl.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
});

// Snap back to normal when she moves her mouse away
polaroidEl.addEventListener('mouseleave', () => {
    polaroidEl.style.transition = 'transform 0.5s ease'; // Add transition back for smooth snap
    polaroidEl.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
});

/* --- FEATURE 7: Click Fireworks --- */
window.addEventListener('click', function(e) {
    // We don't want sparks if she clicks the polaroid directly
    if(e.target.closest('#polaroid')) return;

    createSparks(e.clientX, e.clientY);
});

function createSparks(x, y) {
    const sparkCount = 12; // Number of sparks per click
    for (let i = 0; i < sparkCount; i++) {
        const spark = document.createElement('div');
        spark.classList.add('spark');
        
        // Set the starting position to the mouse click
        spark.style.left = x + 'px';
        spark.style.top = y + 'px';
        
        // Calculate random explosion trajectories using Trigonometry
        const angle = Math.random() * Math.PI * 2;
        const velocity = 50 + Math.random() * 50; // Distance sparks travel
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        // Pass the calculated trajectory to CSS via CSS variables
        spark.style.setProperty('--tx', `${tx}px`);
        spark.style.setProperty('--ty', `${ty}px`);
        
        document.body.appendChild(spark);
        
        // Clean up sparks from the DOM
        setTimeout(() => {
            spark.remove();
        }, 600);
    }
}

/* --- FEATURE 8: Custom Cursor Logic --- */
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', function(e) {
    const posX = e.clientX;
    const posY = e.clientY;

    // The dot follows instantly
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // The outline has a slight, smooth delay
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

/* --- FEATURE 9: The "Forever" Timer --- */
// Change this to the exact date you two got together! (Year, Month index [0-11], Day)
// Note: January is 0, February is 1, March is 2, etc.
const startDate = new Date(2023, 5, 15); // Example: June 15, 2023

function updateTimer() {
    const now = new Date();
    const difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / 1000 / 60) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    // Add leading zeros to keep the formatting neat
    document.getElementById('days').innerText = days.toString().padStart(2, '0');
    document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
}

// Reveal the timer at the same time the Polaroid drops
// Find your existing setTimeout for the polaroid in the typeWriter() function and update it:
/* setTimeout(() => {
        document.getElementById('polaroid').style.display = 'block';
        document.getElementById('love-timer').style.display = 'block'; // NEW
        setInterval(updateTimer, 1000); // Start the clock
        updateTimer(); // Call immediately to avoid 1-second delay
    }, 500);
*/

/* --- FEATURE 10: The Secret Keyboard Easter Egg --- */
let secretCode = ['l', 'o', 'v', 'e'];
let currentCodeIndex = 0;

window.addEventListener('keydown', (e) => {
    // Check if the key pressed matches the next letter in the sequence
    if (e.key.toLowerCase() === secretCode[currentCodeIndex]) {
        currentCodeIndex++;
        
        // If the whole word is typed...
        if (currentCodeIndex === secretCode.length) {
            triggerMassiveHeartExplosion();
            currentCodeIndex = 0; // Reset so she can do it again
        }
    } else {
        currentCodeIndex = 0; // Reset if she types the wrong letter
    }
});

function triggerMassiveHeartExplosion() {
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            // Reusing your createSparks function but making them giant emojis!
            const heart = document.createElement('div');
            heart.innerText = '💖';
            heart.style.position = 'absolute';
            heart.style.left = '50vw';
            heart.style.top = '50vh';
            heart.style.fontSize = (Math.random() * 50 + 20) + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '10001';
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = 200 + Math.random() * 400; 
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            
            heart.style.setProperty('--tx', `${tx}px`);
            heart.style.setProperty('--ty', `${ty}px`);
            heart.style.animation = 'explode 1.5s cubic-bezier(0.25, 1, 0.5, 1) forwards';
            
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 1500);
        }, i * 10); // Stagger the explosions slightly for a cool effect
    }
}