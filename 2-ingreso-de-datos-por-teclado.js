const prompt = require('prompt-sync')();

//ejercicio 1
let nacimineto = prompt('Ingrese su año de nacimiento: ');
let edad = 2026 - parseInt(nacimineto);
console.log(`Usted tiene ${edad} años.`);




//ejercicio 2
let numero1 = parseInt(prompt('Ingrese el primer número: '));
let numero2 = parseInt(prompt('Ingrese el segundo número: '));

let suma = numero1 + numero2;
console.log(`La suma de ${numero1} y ${numero2} es: ${suma}`);
