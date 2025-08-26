/* 1. Crie um array com a idade de jogadores do seu time.
2. Crie uma função que receba esse array e retorne apenas os maiores de 18 anos
(usa operador >=).
3. Mostre o resultado no console. */

const idades = [37, 33, 35, 27, 21, 25, 29]

function maioresIdade(lista) {
  return lista.filter(idade => idade >= 18)
}

console.log(maioresIdade(idades))
