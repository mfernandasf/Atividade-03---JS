/* Crie um array com alguns itens do mercado. Depois:
1. Crie uma função que receba um item como parâmetro.
2. Use .includes() para verificar se o item está na lista.
3. Retorne no console:
○ "✅ Item encontrado" se estiver na lista.
○ "❌ Item não está na lista" se não estiver. */

const produtos = ["Arroz", "Café", "Feijão"]
produtos.push("Farinha")
console.log(produtos.includes("Farinha"))

function verificarItem(item) {
  if (produtos.includes(item)) {
    console.log("Item encontrado")
  } else {
    console.log("Item não está na lista")
  }
}

verificarItem("Farinha")