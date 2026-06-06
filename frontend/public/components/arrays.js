// ARRAYS
// Estos son los métodos más populares

// .filter() 
// .map()
// .fill()
// .findIndexOf()
// .some()
// .every()
// .pop()
// .shift()
// .join()

let Frutas = ["Manzana", "Mango", "Banana", "Fresa", "Fresa", "Uva", "Mango", "Fresa", "Melón", "Sandía"];

// Método filter - regresa solo los elementos que cumplen la condición
let fresas = Frutas.filter(x => x === "Fresa");
console.log(`filter():`, fresas);

// Método map - transforma cada elemento y crea un nuevo array
let frutasMayus = Frutas.map(x => x.toUpperCase());
console.log(`map():`, frutasMayus);

// Método fill - rellena todos los elementos de un array con un valor
let frutasRellenadas = new Array(5).fill("Naranja");
console.log(`fill():`, frutasRellenadas);

// Método findIndex - busca el índice del primer elemento que cumple la condición
let indiceBanana = Frutas.findIndex(x => x === "Banana");
console.log(`findIndex():`, indiceBanana);

// Método some - devuelve true si al menos un elemento cumple la condición
let tieneUva = Frutas.some(x => x === "Uva");
console.log(`some():`, tieneUva);

// Método every - devuelve true si todos los elementos cumplen la condición
let todosString = Frutas.every(x => typeof x === "string");
console.log(`every():`, todosString);

// Método pop - elimina el último elemento del array original y lo devuelve
let copiaFrutas = [...Frutas];
let ultimaFruta = copiaFrutas.pop();
console.log(`pop():`, ultimaFruta, "->", copiaFrutas);

// Método shift - elimina el primer elemento del array original y lo devuelve
let otraCopiaFrutas = [...Frutas];
let primeraFruta = otraCopiaFrutas.shift();
console.log(`shift():`, primeraFruta, "->", otraCopiaFrutas);

// Método join - une los elementos del array en una sola cadena
let listaFrutas = Frutas.join(", ");
console.log(`join():`, listaFrutas);

