let listaAlunos = [
    {nome: "Mauricio", nota: 2},
    {nome: "Paulo", nota: 2},
    {nome: "João", nota: 2}
];

function melhoresAlunos(turma) {
    let aprovados = [];

    for (let i = 0; i < turma.length; i++) {
        if (turma[i].nota >= 6) {
            aprovados.push(turma[i]);
        }
    }

    if (aprovados.length === 0) {
        console.log("Ninguém foi aprovado nesta turma.");
    } else {
        console.log("Processamento concluído com sucesso!");
    }

    return aprovados;
}

let teste1 = melhoresAlunos(listaAlunos);
console.log("Lista final de aprovados:", teste1);