//Função para verificar se um funcionário tem aptidão para um setor específico

function temAptidao(funcionario, setor) {
    for (let i = 0; i < funcionario.aptidoes.length; i++) {
        if (funcionario.aptidoes[i] === setor) {
            return true;
        }
    }
    return false;
}

let funcionario = {
    nome:"Ana",
    aptidoes:["Pista"]
};

console.log(temAptidao(funcionario, "Pista"));

//Função para contar os dias trabalhados por um funcionário

function contarDiasTrabalhados(atribuicoes, funcionarioId) {
    let diasTrabalhados = new Set();

    for (let i = 0; i < atribuicoes.length; i++) {
        if (atribuicoes[i].funcionarioId === funcionarioId) {
            diasTrabalhados.add(atribuicoes[i].dia);
        }
    }

    return diasTrabalhados.size;
}

let atribuicoesPeriodo = [
    { funcionarioId: 1, dia: "2027-01-01" },
    { funcionarioId: 1, dia: "2027-01-01" },
    { funcionarioId: 1, dia: "2027-01-02" },
    { funcionarioId: 2, dia: "2027-01-01" }
];

const atribuicoesTeste = [
    { funcionarioId: 1, dia: "2027-01-01", turnoId: 1, setor: "pista", origem: "escala" },
    { funcionarioId: 2, dia: "2027-01-01", turnoId: 1, setor: "loja", origem: "escala" },
    { funcionarioId: 1, dia: "2027-01-02", turnoId: 1, setor: "pista", origem: "escala" },
    { funcionarioId: 1, dia: "2027-01-03", turnoId: 1, setor: "pista", origem: "escala" },
    { funcionarioId: 2, dia: "2027-01-03", turnoId: 1, setor: "loja", origem: "escala" },
    { funcionarioId: 1, dia: "2027-01-03", turnoId: 2, setor: "loja", origem: "cobertura" }
];

console.log(contarDiasTrabalhados(atribuicoesTeste, 1));
console.log(contarDiasTrabalhados(atribuicoesTeste, 2));
console.log(contarDiasTrabalhados(atribuicoesTeste, 99));
console.log(contarDiasTrabalhados([], 1));
console.log(atribuicoesTeste.length);
