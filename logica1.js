
const prompt = require('prompt-sync')();

// Solicita 3 numeros a los usuarios
let userInput1 = parseFloat(prompt("Ingresa el primer número:"));
let userInput2 = parseFloat(prompt("Ingresa el segundo número:"));
let userInput3 = parseFloat(prompt("Ingresa el tercer número:"));

// Verificar igualdad de numeros
if (userInput1 === userInput2 && userInput2 === userInput3) {
    console.log("Son iguales:", userInput1, userInput2, userInput3);
} else {

    let userInputArray = [userInput1, userInput2, userInput3];

    // Ordena de menor a mayor
    let menorMayor = userInputArray.slice().sort((a, b) => a - b);

    // Ordena de mayor a menor
    let mayorMenor = [...userInputArray].sort((a, b) => b - a);

    // Imprime los resultados
    console.log("Orden de mayor a menor:", mayorMenor.join(", "));
    console.log("Orden de menor a mayor:", menorMayor.join(", "));
}
