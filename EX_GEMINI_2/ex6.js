let produtos = [
    { nome: "Camisa", preco: 80 }, 
    { nome: "Meia", preco: 20 }, 
    { nome: "Boné", preco: 45 },
    { nome: "Relógio", preco: 150 }
];

let promocao = [];

for(i = 0; i < produtos.length; i++) {
    if (produtos[i].preco < 50) {
        promocao.push(produtos[i].nome);
    } else {
        console.log("Estão caros.");
    }
    
}

console.log(promocao); 
