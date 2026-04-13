let alunos = [
    { nome: "Mauricio", nota: 8 },
    { nome: "Ana", nota: 4 },
    { nome: "Carlos", nota: 7 }
];
let aprovados = [];

for (i = 0; i < alunos.length; i++) {
    if(alunos[i].nota >= 7) {
        aprovados.push(alunos[i].nome);
    }
}

console.log(aprovados);