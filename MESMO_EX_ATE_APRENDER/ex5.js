let listaAlunos = [
    {nome: "Mauricio", id: 1},
    {nome: "João", id: 2}
]

function buscarAlunoPorId(lista, idProcurado){
    for(i = 0; i < lista.length; i++){
        if(lista[i].id === idProcurado){
            return "Aluno encontrado: " + lista[i].nome; 
        }
    }
    return "Aluno não encontrado.";  
}

console.log(buscarAlunoPorId(listaAlunos, 2));
console.log(buscarAlunoPorId(listaAlunos, 5));