 // Ambient Sky Particles
const skyParticles = document.getElementById('skyParticles');
const symbols = ['✨', '💫', '💖', '🌟'];

for (let i = 0; i < 18; i++) {
  const el = document.createElement('span');
  el.className = 'particle';
  el.textContent = symbols[i % symbols.length];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.fontSize = (11 + Math.random() * 11) + 'px';
  el.style.animationDuration = (8 + Math.random() * 8) + 's';
  el.style.animationDelay = (Math.random() * 5) + 's';
  skyParticles.appendChild(el);
}

// Pure English Story Chapters
const storyData = [
  {
    title: "A Rainy Evening at Sis Ganj Sahib",
    body: "It was 9:00 PM on 26th September. After spending the day showing Delhi to Palwinder Kaur ma'am, who had come from Amritsar, we stood outside Gurudwara Sis Ganj Sahib in a soft drizzle. As we enjoyed golgappe across the wet street, I booked an Uber ride and playfully joked about always getting older uncles as drivers—just as my phone began to ring.",
    rain: true
  },
  {
    title: "A Phone Call & Live Location",
    body: "Ma'am smiled and said, 'You will find someone nice too.' Right then, the rider called to confirm the pickup. Since the rainy evening made it tricky to spot the exact location, I shared my live location on WhatsApp so he could reach us easily.",
    rain: true
  },
  {
    title: "Capturing the Glow of Red Fort",
    body: "After bidding goodbye to ma'am with a warm hug, we set off on the scooty. Passing the illuminated Red Fort along rain-kissed roads and glowing streetlights looked so magical that I asked him to pause for a second just so I could capture a picture of that view.",
    rain: true
  },
  {
    title: "A Peaceful Ride & Kadah Prasad",
    body: "Throughout the hour-and-a-half journey home, we talked effortlessly, and I felt completely safe and at ease. When he dropped me right outside my gate, I shared warm Kadah Prasad from the Gurudwara with him to take home, offered him water, and wished him a good night.",
    rain: false
  },
  {
    title: "1:00 AM — Where It All Began",
    body: "Later that night around 1:00 AM, my heart felt so happy that I sent him a simple thank-you message before going to sleep. His instant reply sparked a conversation that never really stopped.",
    rain: false
  },
  {
    title: "Hours of Calls, Love & Positive Changes",
    body: "Soon, occasional meetings turned into hours of daily phone calls, and without even realizing it, we fell in love. He brought so many positive changes, warmth, and happiness into my life—making every single day brighter.",
    rain: false
  }
];

let index = 0;
let isAuto = true;
let timer = null;

const introScreen = document.getElementById('introScreen');
const storyScreen = document.getElementById('storyScreen');
const endingScreen = document.getElementById('endingScreen');

const startBtn = document.getElementById('startBtn');
const autoBtn = document.getElementById('autoBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const chapterPill = document.getElementById('chapterPill');
const timelineFill = document.getElementById('timelineFill');
const rainOverlay = document.getElementById('rainOverlay');
const capTitle = document.getElementById('capTitle');
const capBody = document.getElementById('capBody');

function loadScene(i) {
  document.querySelectorAll('.scene-frame').forEach(frame => frame.classList.remove('active'));
  document.getElementById('scene' + i).classList.add('active');

  const item = storyData[i];
  capTitle.textContent = item.title;
  capBody.textContent = item.body;
  chapterPill.textContent = `Scene ${i + 1} of ${storyData.length}`;
  timelineFill.style.width = (((i + 1) / storyData.length) * 100) + '%';

  rainOverlay.classList.toggle('hidden', !item.rain);
  prevBtn.style.visibility = i === 0 ? 'hidden' : 'visible';
  nextBtn.textContent = i === storyData.length - 1 ? 'Finish ✨' : 'Next →';
}

function runAutoPlay() {
  clearInterval(timer);
  if (!isAuto) return;
  timer = setInterval(() => {
    if (index < storyData.length - 1) {
      index++;
      loadScene(index);
    } else {
      clearInterval(timer);
      storyScreen.classList.remove('active');
      endingScreen.classList.add('active');
    }
  }, 7000);
}

startBtn.addEventListener('click', () => {
  introScreen.classList.remove('active');
  storyScreen.classList.add('active');
  index = 0;
  loadScene(0);
  runAutoPlay();
});

nextBtn.addEventListener('click', () => {
  if (index < storyData.length - 1) {
    index++;
    loadScene(index);
    runAutoPlay();
  } else {
    clearInterval(timer);
    storyScreen.classList.remove('active');
    endingScreen.classList.add('active');
  }
});

prevBtn.addEventListener('click', () => {
  if (index > 0) {
    index--;
    loadScene(index);
    runAutoPlay();
  }
});

autoBtn.addEventListener('click', () => {
  isAuto = !isAuto;
  autoBtn.textContent = isAuto ? '⏸ Auto Play' : '▶ Paused';
  if (isAuto) {
    runAutoPlay();
  } else {
    clearInterval(timer);
  }
});