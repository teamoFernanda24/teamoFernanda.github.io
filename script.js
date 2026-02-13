// ABRIR CARTA
document.getElementById("carta").addEventListener("click", function(e) {
  if (!e.target.classList.contains("no") && !e.target.classList.contains("si")) {
    this.classList.toggle("abierta");
  }
});

// BOTÓN NO QUE HUYE
const btnNo = document.getElementById("btnNo");

function moverBoton() {
  const maxX = window.innerWidth - btnNo.offsetWidth;
  const maxY = window.innerHeight - btnNo.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  btnNo.style.position = "fixed";
  btnNo.style.left = randomX + "px";
  btnNo.style.top = randomY + "px";
}

// Para computadora (hover)
btnNo.addEventListener("mouseenter", moverBoton);

// Para celular (cuando lo intentan tocar)
btnNo.addEventListener("touchstart", function(e) {
  e.preventDefault(); // evita que lo presionen
  moverBoton();
});

// EXTRA: si se acercan con clic también huye
btnNo.addEventListener("click", function(e){
  e.preventDefault();
  moverBoton();
});

// MUCHOS CORAZONES
function crearCorazon() {
  const corazon = document.createElement("div");
  corazon.classList.add("corazon");
  corazon.innerHTML = "❤️";

  corazon.style.left = Math.random() * 100 + "vw";
  corazon.style.fontSize = (Math.random() * 30 + 15) + "px";
  corazon.style.animationDuration = (Math.random() * 5 + 4) + "s";

  document.body.appendChild(corazon);

  setTimeout(() => {
    corazon.remove();
  }, 9000);
}

// Ahora MUCHOS más corazones
setInterval(crearCorazon, 150);


// GALAXIA
const canvas = document.getElementById("galaxia");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

for (let i = 0; i < 400; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2,
    speed: Math.random() * 0.5
  });
}

function animateStars() {
  ctx.fillStyle = "rgba(0,0,25,0.5)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "white";

  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fill();

    star.y += star.speed;

    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(animateStars);
}

animateStars();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// BOTÓN SI QUIERO
const btnSi = document.querySelector(".si");

btnSi.addEventListener("click", () => {
  
  // EXPLOSIÓN DE CORAZONES
  for (let i = 0; i < 60; i++) {
    const corazon = document.createElement("div");
    corazon.classList.add("explosion-corazon");
    corazon.innerHTML = "💖";

    const x = (Math.random() - 0.5) * 600 + "px";
    const y = (Math.random() - 0.5) * 600 + "px";

    corazon.style.setProperty("--x", x);
    corazon.style.setProperty("--y", y);

    corazon.style.left = window.innerWidth / 2 + "px";
    corazon.style.top = window.innerHeight / 2 + "px";

    document.body.appendChild(corazon);

    setTimeout(() => corazon.remove(), 1200);
  }

  if (navigator.vibrate) {
  navigator.vibrate([100, 50, 100]);
}

  // MENSAJE FINAL
  alert("Sabía que dirías que sí ❤️");
});


// LLUVIA DE MARGARITAS
function crearMargarita() {
  const margarita = document.createElement("div");
  margarita.classList.add("margarita");
  margarita.innerHTML = "🌼";

  margarita.style.left = Math.random() * 100 + "vw";
  margarita.style.fontSize = (Math.random() * 20 + 20) + "px";
  margarita.style.animationDuration = (Math.random() * 5 + 6) + "s";

  document.body.appendChild(margarita);

  setTimeout(() => margarita.remove(), 11000);
}

// Lluvia continua más elegante
setInterval(crearMargarita, 900);

//NOMBRE 
const nombre = document.getElementById("nombre");

const fuentes = [
  "'Macondo', cursive",
  "'Schoolbell', sans-serif",
  "'Rubik Glitch', serif",
  "'Rock Salt', sans-serif",
  "'Mountains of Christmas', cursive",
  "'Aclonica', cursive",
  "'Creepster', serif"
];

let indice = 0;

setInterval(() => {
  nombre.style.fontFamily = fuentes[indice];
  indice = (indice + 1) % fuentes.length;
}, 450);
