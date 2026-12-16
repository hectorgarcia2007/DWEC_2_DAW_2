EVENT : DESCRIPCION
click : Se activa cuando el boton del raton es precionado y soltado
dbclick : Se activa cuando un elemento es clicado 2 veces
mousemove : Se activa cuando el raton es movido a un elemento especifico
mouseenter : Se activa cuando un raton es movido dentro de un elemento especifico
mouseleave: Cuando sale de un elemento

keypress : Se activa durante el tiempo que una tecla es presionada
keydown : Se activa cuando una tecla es presionada
keyup : Se activa cuando una tecla deja de estar presionada

focus : Se activa cuando un elemento de un formulario se vuelve focus
submit : Se activa cuando un formulario es enviado
blur : Se activa cuando un elemento deja de ser focus

REGEX : DESCRIPCION

- : Almenos una ocurrencia de lo que va antes

\* : De 0 a infinitas ocurrencias de lo que va antes
? : 0 o 1 ocurrencia

[a] : Matches the character between the brackets
[abc] : Matches all characters between the brackets
[a-z] : Matches all characters in the range from a to z
[0-9] : Matches all characters in the range from 0 to 9

ejemplo:
let text = "Black, white, red, green, blue, yellow.";

let result = text.match(/red|green|blue/g);
