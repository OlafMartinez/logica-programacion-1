
const prompt = require('prompt-sync')();

// Solicita 3 numeros a los usuarios
let num1 = parseFloat(prompt("Ingresa el primer número:"));
let num2 = parseFloat(prompt("Ingresa el segundo número:"));
let num3 = parseFloat(prompt("Ingresa el tercer número:"));

// Con if vericamos que los numeros no sean iguales
if (num1 === num2 && num2 === num3) {
    console.log("Son iguales:", num1, num2, num3);
} else {

    // Guardamos los numeros en un arreglo
    let numeros = [num1, num2, num3];

    // Ordena de menor a mayor
    let menorMayor = [...numeros].sort((a, b) => a - b);

    // Ordena de mayor a menor
    let mayorMenor = [...numeros].sort((a, b) => b - a);

    // Imprime los resultados
    console.log("Orden de mayor a menor:", mayorMenor.join(", "));
    console.log("Orden de menor a mayor:", menorMayor.join(", "));
}
