// Select the bubble container
const bubbleBox = document.getElementById('bubble-box');

// Helper function for random number generation
const rand = (min, max) => Math.random() * (max - min) + min;

// Create and animate bubbles
function spawnBubble() {
  const bubble = document.createElement('div');
  bubble.classList.add('bubble');

  // Random bubble size
  const diameter = rand(40, 120);
  bubble.style.width = diameter + 'px';
  bubble.style.height = diameter + 'px';

  // Random horizontal position and animation properties
  bubble.style.left = rand(0, window.innerWidth) + 'px';
  bubble.style.setProperty('--drift', (rand(-30, 30)) + 'px');
  bubble.style.setProperty('--dur', (rand(4, 9)).toFixed(2) + 's');
  bubble.style.setProperty('--opacity', (rand(0.8, 1)).toFixed(2));
  bubble.style.setProperty('--hue', Math.floor(rand(0, 360)) + 'deg');

  // Add to container
  bubbleBox.appendChild(bubble);

  // Remove after animation ends
  const lifeTime = parseFloat(bubble.style.getPropertyValue('--dur')) * 1000;
  setTimeout(() => bubble.remove(), lifeTime);
}

// Spawn a bubble every 500ms
setInterval(spawnBubble, 500);
