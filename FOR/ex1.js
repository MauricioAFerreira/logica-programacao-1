function calcularTempoFila(cortes) {
    somarTempo = 0;
    for (i = 0; i < cortes.length; i++){
        somarTempo += cortes[i];
    }

    return console.log(`O tempo máximo de espera será de: ${somarTempo}!`);
}

calcularTempoFila([10, 10, 10]);