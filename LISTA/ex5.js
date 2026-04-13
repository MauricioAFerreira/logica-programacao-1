function inverterEGuardar(lista){
    let resultado = [];
    for(i = lista.length - 1; i >= 0; i--){
        resultado.push(lista[i]);
    }
    return console.log(resultado);
}

inverterEGuardar([1, 2, 3]);