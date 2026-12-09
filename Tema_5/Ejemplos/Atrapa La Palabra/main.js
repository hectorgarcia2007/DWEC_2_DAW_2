import { ABECEDARIO, ENTER_KEY, MAX_HEIGHT, TIMER } from "./contants.js";

document.getElementById("inputWord").addEventListener("keydown", comprobar);

function comprobar(event) {
  if (event.key === ENTER_KEY) {
    const arraySpans = document.getElementsByTagName("span");

    for (let index = 0; index < arraySpans.length; index++) {
      const element = arraySpans[index];
      if (element.textContent === event.target.value) {
        element.remove();
        let numeroContador = Number.parseInt(
          document.getElementById("idPuntos").textContent,
        );
        numeroContador++;
        document.getElementById("idPuntos").textContent = numeroContador;
      }
    }
    event.textContent = "";
  }
}

function moverElementoRandom(elementoMover) {
  let width = Math.round(Math.random() * 90);
  let height = 0;

  elementoMover.style = `top:${height}vh;left:${width}vw;`;
}

function moveElementoDown(elemento) {
  if (elemento.style.length === 0) {
    elemento.style = `TOP:5vh;`;
    return;
  }
  let currentHeight = Number.parseInt(
    elemento.style.top.substring(0, elemento.style.top.length - 2),
  );

  let currentWidth = Number.parseInt(
    elemento.style.left.substring(0, elemento.style.left.length - 2),
  );

  currentHeight += 5;
  if (currentHeight >= MAX_HEIGHT) {
    elemento.remove();
    let contador = Number.parseInt(
      document.getElementById("idVidas").textContent,
    );
    contador--;
    document.getElementById("idVidas").textContent = contador;
    if (contador === 0) {
      alert("PERDISTE");
    }
    return false;
  }
  elemento.style = `top:${currentHeight}vh;left:${currentWidth}vw;`;
}

function createRandomText() {
  let wordLength = Math.round(Math.random() * 8 + 1);
  let newWord = "";
  for (let index = 0; index < wordLength; index++) {
    newWord += ABECEDARIO[Math.round(Math.random() * ABECEDARIO.length)];
  }
  return newWord;
}

setInterval(() => {
  let newSpan = document.createElement("span");
  newSpan.textContent = createRandomText();
  moverElementoRandom(newSpan);
  document.getElementsByTagName("main")[0].append(newSpan);
  setInterval(() => {
    if (puedeContinuar(newSpan)) {
      moveElementoDown(newSpan);
    }
  }, TIMER);
}, TIMER);

function puedeContinuar(elemento) {
  let currentHeight = Number.parseInt(
    elemento.style.top.substring(0, elemento.style.top.length - 2),
  );

  currentHeight += 5;
  if (currentHeight >= MAX_HEIGH+5) {
    return false;
  }
  return true;
}
