function calcularEngajamento(curtidas, estilos){
    //recebe uma array com os likes
    //recebe outra array com os estilos
    let somaLikes = 0;
    for(let i = 0; i < curtidas.length; i++){
        if(estilos[i] === "Old School"){
            somaLikes += curtidas[i];
        }
    }
    if(somaLikes >= 500) {
        console.log("O estilo Old School está em alta!")
    } else {
        console.log("Tente outro estilo.");
    }

    return somaLikes;
}

let teste = console.log(calcularEngajamento([200, 10, 300], ["Old School", "Outra porra", "Old School"]));
