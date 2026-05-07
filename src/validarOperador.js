function validarOperador(operacao) {
    const operadores = ['+', '-', '*', '/', '%'];

    return operadores.includes(operacao);
}

module.exports = validarOperador;