function filtrarPromocoes(listaProdutos){
    let selecionados = [];

    for (let i = 0; i < listaProdutos.length; i++) {
        if (listaProdutos[i].preco < 50) {
            console.log(listaProdutos[i].nome + "Vendido!");
            selecionados.push(listaProdutos[i].nome);
        } else {
            console.log(listaProdutos[i].nome + "Está muito caro.");
        }
    }

    return selecionados;
}

let estoque = [
    { nome: "Camisa", preco: 80},
    { nome: "Meia", preco: 20},
    { nome: "Boné", preco: 45}
];

let resultado = filtrarPromocoes(estoque);
console.log("Produtos na promoção:", resultado);


