const escenario = document.getElementById("escenario");
const snake = document.getElementById("snake");
const contador = document.getElementById("contadorPuntos");

let fruta = document.createElement("img");

fruta.id = "kefir";
fruta.alt = "kefir";
fruta.src = "kefir.png";
let widthFruta = 0;
let heightFruta = 0;
moverFruta();

escenario.appendChild(fruta);

document.addEventListener("keydown", moverSnake);

let currentHeight = 50;
let currentWidth = 50;
let movimiento = "izq";

function moverSnake(event) {
  switch (event.key) {
    case "ArrowLeft":
      movimiento = "izq";
      break;
    case "ArrowRight":
      movimiento = "der";
      break;
    case "ArrowUp":
      movimiento = "arr";
      break;
    case "ArrowDown":
      movimiento = "abj";
      break;
  }
}

setInterval(() => {
  if (
    currentHeight <= 0 ||
    currentWidth <= 0 ||
    currentHeight >= 100 ||
    currentWidth >= 100
  ) {
  } else {
    if (
      Math.ceil(currentHeight / 3) === Math.ceil(heightFruta / 3) &&
      Math.ceil(currentWidth / 3) === Math.ceil(widthFruta / 3)
    ) {
      moverFruta();
      aumentarNumContador(contador);
    }
    mover();
  }
}, 100);

function mover() {
  switch (movimiento) {
    case "izq":
      currentWidth -= 1;
      break;
    case "der":
      currentWidth += 1;
      break;
    case "arr":
      currentHeight -= 1;
      break;
    case "abj":
      currentHeight += 1;
      break;
  }
  snake.style = `TOP:${currentHeight}vh;LEFT:${currentWidth}vw;`;
}

function moverFruta() {
  widthFruta = Math.round(Math.random() * 100);
  heightFruta = Math.round(Math.random() * 100);

  fruta.style = `top:${heightFruta}vh;left:${widthFruta}vw;`;
}

function aumentarNumContador(contador) {
  let numContador = Number.parseInt(contador.textContent);

  numContador++;

  contador.textContent = numContador;
}
