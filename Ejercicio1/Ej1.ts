// 1. Simulamos que introducimos estos 5 números
let listaNumeros: number[] = [50, 200, 10, 150, 99];
let totalSuma: number = 0;
let contadorMayores: number = 0;

for (let num of listaNumeros) {
    totalSuma += num; // Sumamos
    if (num > 100) {
        contadorMayores++; // Contamos si es mayor de 100
    }
}

console.log("Números: " + listaNumeros);
console.log("Suma total: " + totalSuma);
console.log("Mayores de 100: " + contadorMayores);