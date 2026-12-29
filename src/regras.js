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