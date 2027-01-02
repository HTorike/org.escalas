//Função para adição de setores.

let setores = [

];

let nomesSetores = new Set();
let proximoIdSetor = 1;

function adicionarSetor(nome) {
    let nomeLimpo = nome.replace(/[^a-zA-Z]/g, "");
    let nomeNormalizado = nomeLimpo.toLowerCase();

    if (nomesSetores.has(nomeNormalizado)) {
        return {
            erro: " O setor " + nomeNormalizado + " já está cadastrado."
        };
    }

    let novoSetor = {
        id: proximoIdSetor,
        nome: nomeNormalizado
    };
    proximoIdSetor++;
    setores.push(novoSetor);
    nomesSetores.add(nomeNormalizado);
    return novoSetor;
};

console.log(adicionarSetor("Pista"));
console.log(adicionarSetor("PistA"));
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

];

let proximoIdFuncionario = 1;

function adicionarFuncionario(nomeCompleto, aptidoes, turnoHabitualId) {
    let turnoEncontrado = false;

    for (let i = 0; i < turnos.length; i++) {
        if (turnos[i].id === turnoHabitualId) {
            turnoEncontrado = true;
            break;
        }
    }

    if (!turnoEncontrado) {
        return {
            erro: "O turno habitual informadonão está cadastrado."
        };
    }

    const aptidoesValidadas = [];

    for (let i = 0; i < aptidoes.length; i++) {
        let setorEncontrado = null;

        for (let j = 0; j < setores.length; j++) {
            if (
                setores[j].nome.trim().toLowerCase() ===
                aptidoes[i].trim().toLowerCase()
            ) {
                setorEncontrado = setores[j];
                break;
            }
        }
        if (!setorEncontrado) {
            return {
                erro: "A aptidão " + aptidoes[i] + " não está cadastrada."
            };
        }
        aptidoesValidadas.push(setorEncontrado.nome);
    }

    const novoFuncionario = {
        id: proximoIdFuncionario,
        nomeCompleto: nomeCompleto,
        aptidoes: aptidoesValidadas,
        turnoHabitualId: turnoHabitualId,
        ativo: true
    };

    proximoIdFuncionario++;
    funcionarios.push(novoFuncionario);
    return novoFuncionario;

}

console.log(adicionarFuncionario("Ana Souza", [" pista ", "LOJA"], 1));
console.log(adicionarFuncionario("Bruno Lima", ["Pista", "Segurança"], 2));
console.log(adicionarFuncionario("Carla Dias", ["RH"], 4));
console.log(adicionarFuncionario("Diego Rocha", ["financeiro", "Pista"], 3));
console.log(adicionarFuncionario("Ana Souza", ["pista"], 1));

console.log(funcionarios);
console.log({
    quantidade: funcionarios.length,
    proximoIdFuncionario: proximoIdFuncionario
});

//função para desativar funcionário

function desativarFuncionario(id, nomeCompleto) {
    let nomeInformado = nomeCompleto.trim().toLowerCase();
    let funcionarioEncontrado = null;

    for (let i = 0; i < funcionarios.length; i++) {
        let nomeCadastrado = funcionarios[i].nomeCompleto.trim().toLowerCase();

        if (funcionarios[i].id === id && nomeCadastrado === nomeInformado) {
            funcionarioEncontrado = funcionarios[i];
            break;
        }
    }

    if (!funcionarioEncontrado) {
        return {
            erro: "Funcionário não encontrado com o ID e nome informados."
        };
    }

    if (!funcionarioEncontrado.ativo) {
        return {
            erro: "O funcionário já está inativo."
        };
    }

    funcionarioEncontrado.ativo = false;
    return funcionarioEncontrado;
}

console.log(desativarFuncionario(1, " Carlinhos Maia "));
console.log(desativarFuncionario(1, "Ana Souza"));
console.log(desativarFuncionario(1, "Ana Souza  "));
console.log(desativarFuncionario(99, "Ana Souza"));
console.log(funcionarios);

//Função para listar os funcionários ativos

function listarFuncionariosAtivos(funcionarios) {
    let funcionariosAtivos = [];

    for (let i = 0; i < funcionarios.length; i++) {
        if (!funcionarios[i].ativo) {
            continue;
        }

        funcionariosAtivos.push(funcionarios[i]);
    }

    return funcionariosAtivos;
}

console.log(listarFuncionariosAtivos(funcionarios));
console.log(listarFuncionariosAtivos(funcionarios).length);
console.log(listarFuncionariosAtivos(funcionarios).length);
console.log(funcionarios.length);
