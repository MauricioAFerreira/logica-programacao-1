function listarItens(lista){
    for(i = 0; i < lista.length; i++){
    console.log("Item da posição " + i + " é: " + lista[i]);
    }
}

console.log(listarItens([1, 2, 3]));