const prompt = require('prompt-sync')();

//ejercicio 1

let edad = parseInt(prompt('Ingrese su edad: '));

if (edad >= 18) {
    console.log('puedes Entrar.');
}else {
    console.log('No puedes Entrar.');
}

//ejercicio 2

let numero = parseInt(prompt('Ingrese un número: '));

if (numero < 0) {
    console.log('El número es negativo.');
}else if (numero > 0) {
    console.log('El número es positivo.');
}else {
    console.log('El número es cero.');
}
