/* Crie um array de números de 1 a 10.
Depois:
1. Verifique se o número 7 está no array usando .includes().
2. Use .filter() para pegar apenas os números maiores que 5.
3. Mostre no console o resultado. */

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

console.log(numeros.includes(7))  

const maioresQueCinco = numeros.filter(n => n > 5)

console.log(maioresQueCinco) 