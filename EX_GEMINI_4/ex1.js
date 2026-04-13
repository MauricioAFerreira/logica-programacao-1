function somarPrecos(produtos){
    let precoTotal = 0;
    for(i = 0; i < produtos.length; i++){
        precoTotal += produtos[i].preco;
        //precoTotal.push(itens[i]);
    }
    return precoTotal;
}

let carrinho = [{nome: "Camisa", preco: 100}, {nome: "Tenis", preco: 200}];
let total = somarPrecos(carrinho);
console.log("O valor total é: R$ " + total)