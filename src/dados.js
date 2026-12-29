//Lista setores recebe apenas os setores cadastrados, começa em branco
let setores = [

]

//O contador do próximo id começa em 1
let proximoIdSetor = 1

function adicionarSetor(nome) {
    for(let i = 0; i < setores.length; i++) {
        if(setores[i].nome === nome) {
            return {
                erro: " O setor " + nome + " já está cadastrado."
            };            
        }
    }

    let novoSetor = {
        id: proximoIdSetor,
        nome: nome
    };
    proximoIdSetor++;
    setores.push(novoSetor);
    return novoSetor;
}

console.log(adicionarSetor("Pista"))
console.log(adicionarSetor("Pista"))
console.log(adicionarSetor("Loja"))
console.log(adicionarSetor("RH"))
console.log(adicionarSetor("Financeiro"))

console.log(setores)