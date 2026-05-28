const prompt = require('prompt-sync')();

//ejercicio 1
let numero = prompt('Ingrese un numero: ');
let contador = 1;

while (contador <= numero) {
    console.log(contador);
    contador++;
}

//ejercicio 2
let contraseña = prompt('Ingrese la contraseña: ');

while (contraseña !== '1234') {
    console.log('Contraseña incorrecta. Intente nuevamente.');
    contraseña = prompt('Ingrese la contraseña: ');
}

console.log('Contraseña correcta.');

