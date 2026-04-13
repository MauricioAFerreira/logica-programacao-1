let codigoItem = 1;
let preco = 0;
let quantidade = 2;

if(codigoItem === 1){
    preco += 4;
    console.log("Cachorro Quente custa R$ 4,00");
} else if(codigoItem === 2){
    preco += 2;
    console.log("X-Salada custa R$2,00");
}

let precoTotal = quantidade * preco;

console.log(`Você pediu ${quantidade}`);
console.log(`O preço total foi de R$${precoTotal}`);