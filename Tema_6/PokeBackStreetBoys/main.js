import { NUM_MAX_POKEMON } from "./constantes.js";
import { getPokemon } from "./http_poke_client.js";

let listaPokemon = [];
for (let index = 0; index < 10; index++) {
  const numAleatorioPokemon = Math.floor(Math.random() * NUM_MAX_POKEMON + 1);
  let pokemonAleatorio = await getPokemon(numAleatorioPokemon);
  listaPokemon.push(pokemonAleatorio);
}

for (let index = 0; index < listaPokemon.length; index++) {
  const pokemonAleatorio = listaPokemon[index];
  let figure = document.createElement("figure");
  let imagen = document.createElement("img");
  let figCaption = document.createElement("figcaption");
  imagen.src = pokemonAleatorio.sprites.front_default;
  imagen.alt = pokemonAleatorio.name;
  figCaption.textContent = pokemonAleatorio.name;
  figure.append(imagen);
  figure.append(figCaption);
  document.getElementsByTagName("main")[0].appendChild(figure);
  figure.addEventListener("click", rotatePokemon);
}

async function rotatePokemon(event) {
  if (event.target.nodeName === "FIGCAPTION") {
    let pokemonChange = await getPokemon(event.target.textContent);
    if (event.target.previousElementSibling.src.split("/").includes("back")) {
      event.target.previousElementSibling.src =
        pokemonChange.sprites.front_default;
    } else {
      event.target.previousElementSibling.src =
        pokemonChange.sprites.back_default;
    }
  } else {
     let pokemonChange = await getPokemon(event.target.alt);
    if (event.target.src.split("/").includes("back")) {
      event.target.src =
        pokemonChange.sprites.front_default;
    } else {
      event.target.src =
        pokemonChange.sprites.back_default;
    }
  }
}
