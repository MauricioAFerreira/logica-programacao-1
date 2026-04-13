function orcamentoTatto(tamanho, cor){
    let preco = 0;
    
    if (tamanho === "Pequena") {
        preco += 100;
    } else if (tamanho === "Media") {
        preco += 250;
    } else if (tamanho === "Grande") {
        preco += 500;
    }

    if (cor === "Colorido") {
        preco += 50;
    }

    return preco;
}

let valorFinal = orcamentoTatto("Pequena", "Colorido");
console.log(valorFinal);