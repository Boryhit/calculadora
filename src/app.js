const divisao = require('./divisao');
const soma = require('./soma');
const subtracao = require('./subtracao');
const multiplicacao = require('./multiplicacao');
const porcentagem = require('./porcentagem');
const lerEntrada = require('./entrada');
const validarNumero = require('./validarNumero');
const validarOperador = require('./validarOperador');

function realizarOperacao(num1, operacao, num2)
{
    let resultado;

    num1 = lerEntrada('Digite o primeiro número: ');
    if (!validarNumero(num1)){
        console.log('Entrada inválida. Por favor, insira números válidos!'); 
        return;
    }
    
    operacao = lerEntrada('Digite a operação (+, -, *, /, %): ');
    if (!validarOperador(operacao)){
        console.log('Entrada inválida. Por favor, insira insira uma operação válida (+, -, *, /, %)!'); 
        return;
    }
    
    num2 = lerEntrada('Digite o segundo numero: ');
    if (!validarNumero(num2)){
        console.log('Entrada inválida. Por favor, insira números válidos!'); 
        return;
    }
    
    num1 = parseFloat(num1);
    num2 = parseFloat(num2);
    

    switch (operacao) {
        case '+':
            resultado = soma(num1, num2);
            break;
        case '-':
            resultado = subtracao(num1, num2);
            break;
        case '*':
            resultado = multiplicacao(num1, num2);
            break;
        case '/':
            resultado = divisao(num1, num2);
            break;
        case '%':
            resultado = porcentagem(num1, num2);
            break;
        default:
            console.log('Operação inválida. Por favor, insira uma operação válida (+, -, *, /, %).')
            return undefined;
    }
    return resultado;
}

resultado = realizarOperacao();

if (resultado !== undefined) {
    console.log('Resultado: ', resultado)
}