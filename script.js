// =====================================
// CURSOR GLOW
// =====================================

const glow =
document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

  glow.style.left =
  e.clientX + "px";

  glow.style.top =
  e.clientY + "px";

});

// =====================================
// PARTICLES / FOG
// =====================================

const particles =
document.querySelector(".particles");

// CREATE PARTICLES

function createParticle(){

  const particle =
  document.createElement("span");

  // RANDOM SIZE

  const size =
  Math.random() * 5 + 2;

  particle.style.width =
  size + "px";

  particle.style.height =
  size + "px";

  // RANDOM SIDE

  const side =
  Math.floor(Math.random() * 4);

  let x,y,speedX,speedY;

  // TOP

  if(side === 0){

    x =
    Math.random() * window.innerWidth;

    y = -50;

    speedX =
    (Math.random() - 0.5) * 0.4;

    speedY =
    Math.random() * 0.7 + 0.3;

  }

  // RIGHT

  else if(side === 1){

    x =
    window.innerWidth + 50;

    y =
    Math.random() * window.innerHeight;

    speedX =
    -(Math.random() * 0.7 + 0.3);

    speedY =
    (Math.random() - 0.5) * 0.4;

  }

  // BOTTOM

  else if(side === 2){

    x =
    Math.random() * window.innerWidth;

    y =
    window.innerHeight + 50;

    speedX =
    (Math.random() - 0.5) * 0.4;

    speedY =
    -(Math.random() * 0.7 + 0.3);

  }

  // LEFT

  else{

    x = -50;

    y =
    Math.random() * window.innerHeight;

    speedX =
    Math.random() * 0.7 + 0.3;

    speedY =
    (Math.random() - 0.5) * 0.4;

  }

  particles.appendChild(particle);

  // MOVEMENT

  function animate(){

    x += speedX;

    y += speedY;

    particle.style.transform =
    `translate(${x}px,${y}px)`;

    // REMOVE WHEN OUTSIDE

    if(
      x < -120 ||
      x > window.innerWidth + 120 ||
      y < -120 ||
      y > window.innerHeight + 120
    ){

      particle.remove();

      // CREATE NEW PARTICLE

      createParticle();

      return;

    }

    requestAnimationFrame(animate);

  }

  animate();

}

// INITIAL PARTICLES

for(let i = 0; i < 45; i++){

  createParticle();

}

// =====================================
// TRAILER BUTTON
// =====================================

const trailerBtn =
document.getElementById("watchTrailer");

const videoPanel =
document.getElementById("videoPanel");

const trailerFrame =
document.getElementById("trailerFrame");

trailerBtn.addEventListener("click",()=>{

  videoPanel.classList.add("active");

  trailerFrame.src =
  "https://www.youtube.com/embed/gCcx85zbxz4?autoplay=1";

});