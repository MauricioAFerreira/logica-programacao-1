function inverterLista(lista){
    let invertida = [];

    for(i = lista.length - 1; i >= 0; i--){
            invertida.push(lista[i]);
    }
    return invertida;
}

let teste = inverterLista([1, 2, 3]);
console.log(teste);