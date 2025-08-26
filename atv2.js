/*
1. Crie um array de usuários: ["Levi", "joao", "maria"].
2. Crie uma função que receba um nome digitado (string).
3. Se o nome estiver no array, mostre "Bem-vindo, <nome>!".
4. Se não estiver, mostre "Usuário não encontrado".
*/

const usuarios = ["Levi", "joao", "maria"]

function nomeDigitado() {
  let name = prompt("Insira um nome: ")
  
  if (usuarios.includes(name)) {
    console.log(`Bem-vindo, ${name}!`)
  } else {
    console.log("Usuário não encontrado")
  }
}

// chamar a função
nomeDigitado()