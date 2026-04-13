function fecharCaixaDia(listaTamanhos, listaCores) {
    let caixaTotal = 0;

    for(let i = 0; i < listaTamanhos.length; i++) {

        if (listaTamanhos[i] === "Pequena") {
            caixaTotal += 100;
        } else if (listaTamanhos[i] === "Media") {
            caixaTotal += 250;
        } else if (listaTamanhos[i] === "Grande") {
            caixaTotal += 500;
        }

        if (listaCores[i] === "Colorido") {
            caixaTotal += 50;
        }
    }

    if (caixaTotal > 800) {
        caixaTotal -= (caixaTotal * 0.10);
    }

    return caixaTotal;
}

let saber = fecharCaixaDia(["Pequena", "Grande"], ["Colorido", "Preto"]);
console.log(`O lucro líquido foi: R$ ${saber}`);