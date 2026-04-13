let listaEstacio = [
    {nome: "Mauricio", nota: 10},
    {nome: "Igor", nota: 3},
    {nome: "Pedro", nota: 6}
];

function filtrarNotas(turma){
    let aprovados = [];
    for(let i = 0; i < turma.length; i++){
        if(turma[i].nota >= 6) {
            aprovados.push(turma[i]);
        }
    }
    return aprovados;
}

let resultado = filtrarNotas(listaEstacio);
console.log("Os aprovados são: ");
console.log(resultado);