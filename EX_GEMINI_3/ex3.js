function filtrarBaratos(precos, limite){
    let achados = [];

    for(i = 0; i < precos.length; i++){
        if(precos[i] <= limite){
            achados.push(precos[i]);
        } 
    } 

    if(achados.length == 0){
        console.log(`Limite ultrapassado. Nenhum item encontrado.`);
    } else {
        console.log(`Encontramos alguns itens dentro do seu orçamento!`);
    }
    
    return achados;
}

let pecas = [100, 200, 300];
let verificarPrecos = filtrarBaratos(pecas, 500);
console.log(verificarPrecos);