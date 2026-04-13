let agendamentos = [
    { cliente: "João", valor: 50.00, pago: true },
    { cliente: "Maria", valor: 80.00, pago: false },
    { cliente: "Mauricio", valor: 100.00, pago: false },
    { cliente: "Ana", valor: 60.00, pago: true },
    { cliente: "Carlos", valor: 30.00, pago: false }
];

let devedores = []; 
let totalPendente = 0;

for(i = 0; i < agendamentos.length; i++){
    if(agendamentos[i].pago === false){
    devedores.push(agendamentos[i].cliente);

    totalPendente += agendamentos[i].valor;

    console.log(agendamentos[i].cliente + " Está devendo!");
    } else {
        console.log(agendamentos[i].cliente + " Não está devendo.");
    }
}

console.log("Devedores: " + devedores);
console.log("Total a receber: R$" + totalPendente);