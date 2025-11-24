// Solar System Animation
const solarSystemCanvas = document.getElementById('solarSystemCanvas');
const solarCtx = solarSystemCanvas.getContext('2d');

// Set canvas size
function resizeSolarCanvas() {
    solarSystemCanvas.width = solarSystemCanvas.offsetWidth;
    solarSystemCanvas.height = solarSystemCanvas.offsetHeight;
}
resizeSolarCanvas();
window.addEventListener('resize', resizeSolarCanvas);

// Planet data
const planets = [
    { name: 'Sun', radius: 25, distance: 0, color: '#FFD700', speed: 0, angle: 0 },
    { name: 'Mercury', radius: 8, distance: 60, color: '#8C7853', speed: 0.02, angle: 0 },
    { name: 'Venus', radius: 10, distance: 85, color: '#FFC649', speed: 0.015, angle: 45 },
    { name: 'Earth', radius: 12, distance: 110, color: '#4ECDC4', speed: 0.012, angle: 90 },
    { name: 'Mars', radius: 10, distance: 135, color: '#FF6B6B', speed: 0.01, angle: 135 },
    { name: 'Jupiter', radius: 20, distance: 170, color: '#D8CA9D', speed: 0.007, angle: 180 },
    { name: 'Saturn', radius: 18, distance: 200, color: '#FAD5A5', speed: 0.005, angle: 225 },
    { name: 'Uranus', radius: 14, distance: 230, color: '#4FD0E7', speed: 0.004, angle: 270 },
    { name: 'Neptune', radius: 13, distance: 260, color: '#4B70DD', speed: 0.003, angle: 315 }
];

let animationId;
let hoveredPlanet = null;

function drawSolarSystem() {
    const centerX = solarSystemCanvas.width / 2;
    const centerY = solarSystemCanvas.height / 2;
    
    // Clear canvas
    solarCtx.clearRect(0, 0, solarSystemCanvas.width, solarSystemCanvas.height);
    
    // Draw orbits
    planets.forEach(planet => {
        if (planet.distance > 0) {
            solarCtx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            solarCtx.lineWidth = 1;
            solarCtx.beginPath();
            solarCtx.arc(centerX, centerY, planet.distance, 0, Math.PI * 2);
            solarCtx.stroke();
        }
    });
    
    // Draw planets
    planets.forEach(planet => {
        const x = centerX + Math.cos(planet.angle) * planet.distance;
        const y = centerY + Math.sin(planet.angle) * planet.distance;
        
        // Draw planet
        solarCtx.beginPath();
        solarCtx.arc(x, y, planet.radius, 0, Math.PI * 2);
        
        // Gradient for planets
        const gradient = solarCtx.createRadialGradient(x - planet.radius/3, y - planet.radius/3, 0, x, y, planet.radius);
        gradient.addColorStop(0, planet.color);
        gradient.addColorStop(1, planet.color + '80');
        solarCtx.fillStyle = gradient;
        solarCtx.fill();
        
        // Highlight on hover
        if (hoveredPlanet === planet.name) {
            solarCtx.strokeStyle = '#FFFFFF';
            solarCtx.lineWidth = 2;
            solarCtx.stroke();
            
            // Draw planet name
            solarCtx.fillStyle = '#FFFFFF';
            solarCtx.font = '14px Arial';
            solarCtx.textAlign = 'center';
            solarCtx.fillText(planet.name, x, y - planet.radius - 15);
        }
        
        // Draw Saturn's rings
        if (planet.name === 'Saturn') {
            solarCtx.strokeStyle = 'rgba(250, 213, 165, 0.6)';
            solarCtx.lineWidth = 2;
            solarCtx.beginPath();
            solarCtx.ellipse(x, y, planet.radius + 5, planet.radius - 3, 0, 0, Math.PI * 2);
            solarCtx.stroke();
        }
        
        // Update angle
        planet.angle += planet.speed;
    });
    
    // Draw stars in background
    for (let i = 0; i < 50; i++) {
        const starX = (i * 37) % solarSystemCanvas.width;
        const starY = (i * 73) % solarSystemCanvas.height;
        const brightness = Math.random() * 0.5 + 0.5;
        solarCtx.fillStyle = `rgba(255, 255, 255, ${brightness})`;
        solarCtx.fillRect(starX, starY, 1, 1);
    }
    
    animationId = requestAnimationFrame(drawSolarSystem);
}

// Mouse interaction for solar system
solarSystemCanvas.addEventListener('mousemove', (e) => {
    const rect = solarSystemCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = solarSystemCanvas.width / 2;
    const centerY = solarSystemCanvas.height / 2;
    
    hoveredPlanet = null;
    planets.forEach(planet => {
        const planetX = centerX + Math.cos(planet.angle) * planet.distance;
        const planetY = centerY + Math.sin(planet.angle) * planet.distance;
        const distance = Math.sqrt((x - planetX) ** 2 + (y - planetY) ** 2);
        
        if (distance < planet.radius + 5) {
            hoveredPlanet = planet.name;
            solarSystemCanvas.style.cursor = 'pointer';
        }
    });
    
    if (!hoveredPlanet) {
        solarSystemCanvas.style.cursor = 'default';
    }
});

// Start solar system animation
drawSolarSystem();

// Virtual Telescope
const telescopeCanvas = document.getElementById('telescopeCanvas');
const telescopeCtx = telescopeCanvas.getContext('2d');

function resizeTelescopeCanvas() {
    telescopeCanvas.width = telescopeCanvas.offsetWidth;
    telescopeCanvas.height = telescopeCanvas.offsetHeight;
}
resizeTelescopeCanvas();
window.addEventListener('resize', resizeTelescopeCanvas);

// Star data for constellations
const constellations = {
    'all': [
        { x: 0.2, y: 0.3, brightness: 0.9, name: 'Polaris' },
        { x: 0.4, y: 0.2, brightness: 0.8, name: 'Vega' },
        { x: 0.6, y: 0.4, brightness: 0.7, name: 'Sirius' },
        { x: 0.3, y: 0.6, brightness: 0.85, name: 'Betelgeuse' },
        { x: 0.7, y: 0.5, brightness: 0.75, name: 'Rigel' },
        { x: 0.5, y: 0.7, brightness: 0.8, name: 'Arcturus' },
        { x: 0.8, y: 0.3, brightness: 0.7, name: 'Capella' },
        { x: 0.2, y: 0.8, brightness: 0.75, name: 'Spica' },
        { x: 0.9, y: 0.6, brightness: 0.65, name: 'Antares' },
        { x: 0.1, y: 0.5, brightness: 0.8, name: 'Altair' }
    ],
    'ursa-major': [
        { x: 0.3, y: 0.3, brightness: 0.9, name: 'Dubhe' },
        { x: 0.35, y: 0.35, brightness: 0.85, name: 'Merak' },
        { x: 0.4, y: 0.4, brightness: 0.8, name: 'Phecda' },
        { x: 0.45, y: 0.45, brightness: 0.75, name: 'Megrez' },
        { x: 0.5, y: 0.5, brightness: 0.8, name: 'Alioth' },
        { x: 0.55, y: 0.55, brightness: 0.85, name: 'Mizar' },
        { x: 0.6, y: 0.6, brightness: 0.9, name: 'Alkaid' }
    ],
    'orion': [
        { x: 0.4, y: 0.3, brightness: 0.9, name: 'Betelgeuse' },
        { x: 0.5, y: 0.4, brightness: 0.85, name: 'Bellatrix' },
        { x: 0.6, y: 0.5, brightness: 0.9, name: 'Rigel' },
        { x: 0.45, y: 0.45, brightness: 0.8, name: 'Mintaka' },
        { x: 0.5, y: 0.5, brightness: 0.85, name: 'Alnilam' },
        { x: 0.55, y: 0.55, brightness: 0.8, name: 'Alnitak' }
    ],
    'cassiopeia': [
        { x: 0.3, y: 0.4, brightness: 0.9, name: 'Schedar' },
        { x: 0.4, y: 0.35, brightness: 0.85, name: 'Caph' },
        { x: 0.5, y: 0.3, brightness: 0.8, name: 'Cih' },
        { x: 0.6, y: 0.35, brightness: 0.85, name: 'Ruchbah' },
        { x: 0.7, y: 0.4, brightness: 0.9, name: 'Segin' }
    ],
    'leo': [
        { x: 0.4, y: 0.3, brightness: 0.9, name: 'Regulus' },
        { x: 0.5, y: 0.4, brightness: 0.85, name: 'Denebola' },
        { x: 0.45, y: 0.5, brightness: 0.8, name: 'Algieba' },
        { x: 0.35, y: 0.45, brightness: 0.75, name: 'Zosma' },
        { x: 0.55, y: 0.35, brightness: 0.8, name: 'Chertan' }
    ]
};

let currentConstellation = 'all';
let zoomLevel = 1;
let mouseX = 0;
let mouseY = 0;
let viewOffsetX = 0;
let viewOffsetY = 0;
let isDragging = false;
let lastMouseX = 0;
let lastMouseY = 0;

function drawTelescope() {
    telescopeCtx.clearRect(0, 0, telescopeCanvas.width, telescopeCanvas.height);
    
    // Draw background stars
    for (let i = 0; i < 200; i++) {
        const x = (i * 137) % telescopeCanvas.width;
        const y = (i * 211) % telescopeCanvas.height;
        const brightness = Math.random() * 0.3 + 0.2;
        const size = Math.random() * 1.5 + 0.5;
        telescopeCtx.fillStyle = `rgba(255, 255, 255, ${brightness})`;
        telescopeCtx.beginPath();
        telescopeCtx.arc(x, y, size, 0, Math.PI * 2);
        telescopeCtx.fill();
    }
    
    // Draw constellation stars
    const stars = constellations[currentConstellation] || constellations['all'];
    const centerX = telescopeCanvas.width / 2 + viewOffsetX;
    const centerY = telescopeCanvas.height / 2 + viewOffsetY;
    
    stars.forEach((star, index) => {
        const x = centerX + (star.x - 0.5) * telescopeCanvas.width * zoomLevel;
        const y = centerY + (star.y - 0.5) * telescopeCanvas.height * zoomLevel;
        
        // Draw star
        const size = star.brightness * 4 * zoomLevel;
        const gradient = telescopeCtx.createRadialGradient(x, y, 0, x, y, size);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${star.brightness})`);
        gradient.addColorStop(0.5, `rgba(78, 205, 196, ${star.brightness * 0.5})`);
        gradient.addColorStop(1, 'rgba(78, 205, 196, 0)');
        
        telescopeCtx.fillStyle = gradient;
        telescopeCtx.beginPath();
        telescopeCtx.arc(x, y, size, 0, Math.PI * 2);
        telescopeCtx.fill();
        
        // Draw star name on hover
        const distance = Math.sqrt((mouseX - x) ** 2 + (mouseY - y) ** 2);
        if (distance < size + 10) {
            telescopeCtx.fillStyle = '#FFFFFF';
            telescopeCtx.font = '14px Arial';
            telescopeCtx.textAlign = 'center';
            telescopeCtx.fillText(star.name, x, y - size - 15);
        }
        
        // Draw constellation lines
        if (index > 0 && currentConstellation !== 'all') {
            const prevStar = stars[index - 1];
            const prevX = centerX + (prevStar.x - 0.5) * telescopeCanvas.width * zoomLevel;
            const prevY = centerY + (prevStar.y - 0.5) * telescopeCanvas.height * zoomLevel;
            
            telescopeCtx.strokeStyle = 'rgba(78, 205, 196, 0.3)';
            telescopeCtx.lineWidth = 1;
            telescopeCtx.beginPath();
            telescopeCtx.moveTo(prevX, prevY);
            telescopeCtx.lineTo(x, y);
            telescopeCtx.stroke();
        }
    });
    
    // Draw crosshair at mouse position
    telescopeCtx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    telescopeCtx.lineWidth = 1;
    telescopeCtx.setLineDash([5, 5]);
    telescopeCtx.beginPath();
    telescopeCtx.moveTo(mouseX - 20, mouseY);
    telescopeCtx.lineTo(mouseX + 20, mouseY);
    telescopeCtx.moveTo(mouseX, mouseY - 20);
    telescopeCtx.lineTo(mouseX, mouseY + 20);
    telescopeCtx.stroke();
    telescopeCtx.setLineDash([]);
    
    requestAnimationFrame(drawTelescope);
}

// Telescope event listeners
telescopeCanvas.addEventListener('mousemove', (e) => {
    const rect = telescopeCanvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    
    if (isDragging) {
        viewOffsetX += (mouseX - lastMouseX);
        viewOffsetY += (mouseY - lastMouseY);
    }
    
    lastMouseX = mouseX;
    lastMouseY = mouseY;
});

telescopeCanvas.addEventListener('mousedown', (e) => {
    isDragging = true;
});

telescopeCanvas.addEventListener('mouseup', () => {
    isDragging = false;
});

telescopeCanvas.addEventListener('mouseleave', () => {
    isDragging = false;
});

// Custom Dropdown Functionality
const dropdownSelected = document.getElementById('dropdownSelected');
const dropdownMenu = document.getElementById('dropdownMenu');
const dropdownItems = document.querySelectorAll('.dropdown-item');

// Toggle dropdown
dropdownSelected.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle('show');
    dropdownSelected.classList.toggle('active');
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!dropdownSelected.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownMenu.classList.remove('show');
        dropdownSelected.classList.remove('active');
    }
});

// Handle dropdown item selection
dropdownItems.forEach(item => {
    item.addEventListener('click', () => {
        const value = item.getAttribute('data-value');
        const text = item.querySelector('span').textContent;
        const icon = item.querySelector('i:first-child').className;
        
        // Update selected display
        dropdownSelected.querySelector('span').textContent = text;
        dropdownSelected.querySelector('i:first-child').className = icon;
        
        // Update selected state
        dropdownItems.forEach(i => i.classList.remove('selected'));
        item.classList.add('selected');
        
        // Update constellation
        currentConstellation = value;
        viewOffsetX = 0;
        viewOffsetY = 0;
        
        // Close dropdown
        dropdownMenu.classList.remove('show');
        dropdownSelected.classList.remove('active');
    });
});

// Set initial selected state
dropdownItems.forEach(item => {
    if (item.getAttribute('data-value') === currentConstellation) {
        item.classList.add('selected');
    }
});

// Zoom slider
document.getElementById('zoomSlider').addEventListener('input', (e) => {
    zoomLevel = parseFloat(e.target.value);
});

// Start telescope animation
drawTelescope();

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add falling stars effect
function createFallingStar() {
    const star = document.createElement('div');
    star.className = 'star-fall';
    star.style.left = Math.random() * 100 + '%';
    star.style.animationDuration = (Math.random() * 2 + 2) + 's';
    star.style.animationDelay = Math.random() * 2 + 's';
    document.body.appendChild(star);
    
    setTimeout(() => {
        star.remove();
    }, 5000);
}

// Create falling stars periodically
setInterval(createFallingStar, 3000);

// Add more background stars dynamically
function createBackgroundStars() {
    const starsContainer = document.querySelector('.stars');
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.width = Math.random() * 2 + 'px';
        star.style.height = star.style.width;
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.backgroundColor = '#FFFFFF';
        star.style.borderRadius = '50%';
        star.style.opacity = Math.random() * 0.5 + 0.3;
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite`;
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

createBackgroundStars();

