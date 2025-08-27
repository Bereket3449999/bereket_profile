// Portfolio Filtering
const filterButtons = document.querySelectorAll('.filter-buttons button');
const cards = document.querySelectorAll('.card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      if(filter === 'all' || card.classList.contains(filter)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Modal Preview
const modal = document.getElementById("previewModal");
const modalImg = document.getElementById("modalImage");
const captionText = document.querySelector(".caption");
let currentImages = [];
let currentIndex = 0;

cards.forEach(card => {
  card.addEventListener('click', () => {
    currentImages = card.dataset.images.split(',');
    currentIndex = 0;
    openModal();
  });
});

function openModal() {
  modal.style.display = "block";
  modalImg.src = currentImages[currentIndex];
}

document.querySelector(".close").onclick = function() {
  modal.style.display = "none";
}

// Next/Prev
document.querySelector(".next").onclick = function(){
  currentIndex = (currentIndex + 1) % currentImages.length;
  modalImg.src = currentImages[currentIndex];
}

document.querySelector(".prev").onclick = function(){
  currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
  modalImg.src = currentImages[currentIndex];
}

// Particle Background
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];
const colors = ['#ff0055','#ff3388','#ff66aa','#fff'];

class Particle {
  constructor(x,y,radius,color){
    this.x=x;
    this.y=y;
    this.radius=radius;
    this.color=color;
    this.speedX=(Math.random()-0.5)*1.5;
    this.speedY=(Math.random()-0.5)*1.5;
  }
  draw(){
    ctx.beginPath();
    ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);
    ctx.fillStyle=this.color;
    ctx.fill();
  }
  update(){
    this.x += this.speedX;
    this.y += this.speedY;
    if(this.x<0||this.x>canvas.width) this.speedX*=-1;
    if(this.y<0||this.y>canvas.height) this.speedY*=-1;
    this.draw();
  }
}

function initParticles(){
  particlesArray = [];
  for(let i=0;i<100;i++){
    let radius=Math.random()*3+1;
    let x=Math.random()*canvas.width;
    let y=Math.random()*canvas.height;
    let color=colors[Math.floor(Math.random()*colors.length)];
    particlesArray.push(new Particle(x,y,radius,color));
  }
}
function animateParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particlesArray.forEach(p=>p.update());
  requestAnimationFrame(animateParticles);
}
initParticles();
animateParticles();

window.addEventListener('resize',()=>{
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
});

// Animate Skill Bars on scroll
const skillBars = document.querySelectorAll('.skill-bar div');
const aboutSection = document.querySelector('#about');

window.addEventListener('scroll',()=>{
  const sectionTop = aboutSection.getBoundingClientRect().top;
  if(sectionTop < window.innerHeight - 100){
    skillBars.forEach(bar=>{
      bar.style.width = bar.style.width || bar.style.setProperty('--width', bar.style.width = bar.getAttribute('data-width') || bar.style.width);
    });
  }
});
