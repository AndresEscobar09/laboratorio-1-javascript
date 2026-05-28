const prompt = require('prompt-sync')();

//ejercicio 1

for(let i = 1; i <= 10; i++) {
    console.log(i);
}

//ejercicio 2

let numero = parseInt(prompt('Ingrese un número: '));
console.log("la tabla de ",numero, "es: ");

for(let i = 1; i <= 10; i++) {

    console.log(`${numero} x ${i} = ${numero * i}`);
}