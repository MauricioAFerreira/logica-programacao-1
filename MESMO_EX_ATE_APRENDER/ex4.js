let listaAlunos = [
    {aluno: "Mauricio", nota: 6},
    {aluno: "João", nota: 6},
    {aluno: "Thiago", nota: 7}
];

function quemPassou(turma){
    let aprovados = [];
    let reprovados = [];

    for(i = 0; i < turma.length; i++){
        if(turma[i].nota >= 6){
            aprovados.push(turma[i]);
        } else {
            reprovados.push(turma[i]);
        }
    }
    
    if(aprovados.length === 0){
        console.log("Ninguem foi aprovado. Pior turma da escola!");
    } else if(reprovados.length > 0){
        console.log("Alguns alunos não passaram. Segue lista de reprovados: ");
    } else if(aprovados.length > 0){
        console.log("Todos passaram!");
    } else {
        console.log("Verificação concluída!");
    }

    return {aprovados,
            reprovados};
}

let teste = quemPassou(listaAlunos);
console.log("Relatório Final: ", teste);