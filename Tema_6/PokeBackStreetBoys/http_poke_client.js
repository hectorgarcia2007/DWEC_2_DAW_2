import { URL_BASE } from "./constantes.js";

async function getPokemon(numPokedex) {
  var myHeaders = new Headers();

  var config = {
    method: "GET",
    headers: myHeaders,
    mode: "cors",
    cache: "default",
  };

  var myRequest = new Request(`${URL_BASE}/pokemon/${numPokedex}`, config);

  let peticion = await fetch(myRequest);
  return await peticion.json();
}

export { getPokemon };
