//Função para adição de setores.

let setores = [

];

let proximoIdSetor = 1;

function adicionarSetor(nome) {
    for(let i = 0; i < setores.length; i++) {
        if(setores[i].nome === nome) {
            return {
                erro: " O setor " + nome + " já está cadastrado."
            };            
        };
    };

    let novoSetor = {
        id: proximoIdSetor,
        nome: nome
    };
    proximoIdSetor++;
    setores.push(novoSetor);
    return novoSetor;
};

console.log(adicionarSetor("Pista"));
console.log(adicionarSetor("Pista"));
console.log(adicionarSetor("Loja"));
console.log(adicionarSetor("RH"));
console.log(adicionarSetor("Financeiro"));

console.log(setores);

//Função para criação de turnos

let turnos = [

];

let proximoIdTurno = 1;

function adicionarTurno(nome, inicio, fim, minimoPorSetor) {
    for(let i = 0; i <turnos.length; i++) {
        if(turnos[i].inicio === inicio && turnos[i].fim === fim) {
            return {
                erro: "O turno " + nome + " já está cadastrado."
            };            
        }
    };

    let novoTurno = {
        id: proximoIdTurno,
        nome: nome,
        inicio: inicio,
        fim: fim,
        minimoPorSetor: minimoPorSetor
    };
    proximoIdTurno++;
    turnos.push(novoTurno);
    return novoTurno;
};

console.log(turnos, proximoIdTurno);
console.log(adicionarTurno("Manhã", "05:16", "14:40", {Pista: 2, Loja: 2, RH: 1, Financeiro: 1}));
console.log(adicionarTurno("Tarde", "12:36", "22:00", {Pista: 3, Loja: 3, RH: 1, Financeiro: 1}));
console.log(adicionarTurno("Manhã", "05:16", "14:40", {Pista: 2, Loja: 2, RH: 1, Financeiro: 1}));
console.log(adicionarTurno("Intermediário", "09:00", "20:00", {Pista: 1, Loja: 1, RH: 1, Financeiro: 1}));

//Função para criação de funcionários

let funcionarios = [

]

let proximoIdFuncionario = 1;

function adicionarFuncionario(nomeCompleto, aptidoes, turnoHabitualId) {
    let turnoEncontrado = false;
    for (let i = 0; i < turnos.length; i++) {
        if (turnos[i].id === turnoHabitualId) {
            turnoEncontrado = true;
        }
    };
    if (turnoEncontrado === false) {
        return {
            erro: "O turno habitual informado não existe."
        };
    };
};

console.log(adicionarFuncionario("Ana", ["Pista"], 1));
console.log(adicionarFuncionario("Bruno", ["Loja"], 99));