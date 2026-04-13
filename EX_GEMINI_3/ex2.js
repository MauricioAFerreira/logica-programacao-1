function existeNaLista(lista, itemProcurado){
    for(i = 0; i < lista.length; i++){
        if(itemProcurado == lista[i]){
            console.log(`${itemProcurado} está disponível!`);
            return true;
        } 
        }

        console.log(`${itemProcurado} não existe na lista.`);
            return false;
    }

let buscador = existeNaLista(['feijão', 'morango', 'agua'], 'morango');
console.log(buscador);