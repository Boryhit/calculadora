var prompt = require('prompt-sync')();

function menuCalculadora () {
    console.log("\n==== MENU ====");
    console.log("===============");
    console.log("1- Adição");
    console.log("2- Subtração")
    console.log("3- Multiplicação");
    console.log("4- Divisão");
    console.log("5- Raiz Quadrada");
    console.log("6- Potência");
    console.log("7- Porcentagem");
    console.log("0- SAIR");
    console.log("===============");

    let menu = parseInt(prompt("Digite qual operação você deseja realizar: "));
    console.log(typeof menu);
    switch (menu) {
        case 1:
            console.log("Opção 1: Adição");
            somar();
            break;
        case 2:
            console.log("Opção 2: Subtração");
            subtrair();
            break;
        case 3:
            console.log("Opção 3: Multiplicação");
            multiplicar();
            break;
        case 4:
            console.log("Opção 4: Divisão");
            dividir();
            break;
        case 5: 
            console.log("Opção 5: Raiz Quadrada");
            raiz();
            break;
        case 6:
            console.log("Opção 6: Potência");
            elevar();
            break
        case 7:
            console.log("Opção 7: Porcentagem");
            porcentagem();
            break;
        case 0:
            console.log("Encerrando o cadastro");
            break;
        default:
            console.log("Opção inválida!");
            menuCalculadora();
            break;
        };
    };

function somar () {
    let num1 = parseInt(prompt("Digite um número: "));
    validarNumero(num1);
        let num2 = parseInt(prompt("Digite outro número: "));
        validarNumero(num2);
            const resultado = (num1 + num2);
            console.log(`A soma do ${num1} + ${num2} é: ${resultado}`);
    voltarMenu();
};

function subtrair() {
    let num1 = parseInt(prompt("Digite um número: "));
    validarNumero(num1);
    let num2 = parseInt(prompt("Digite outro número: "));
    validarNumero(num2);

    const resultado = (num1 - num2);
    console.log(`A subtração do ${num1} - ${num2} é: ${resultado}`);
    voltarMenu();
};

function multiplicar() {
    let num1 = parseInt(prompt("Digite um número: "));
    validarNumero(num1);
    let num2 = parseInt(prompt("Digite outro número: "));
    validarNumero(num2);

    const resultado = (num1 * num2);
    console.log(`A multiplicação do ${num1} x ${num2} é: ${resultado}`);
    voltarMenu();
};

function dividir() {
    let num1 = parseInt(prompt("Digite um número: "));
    validarNumero(num1);
    let num2 = parseInt(prompt("Digite outro número: "));
    validarNumero(num2);
        if (num2 === 0){
            console.log("Não é possível dividir por zero");
        } else {
            const resultado = (num1 / num2);
            console.log(`A divisão do ${num1} % ${num2} é: ${resultado}`);
        };
    voltarMenu();
};

function raiz() {
    let num = parseFloat(prompt("Digite o número: "));
    validarNumero(num);
        if (num < 0) {
            console.log("Não existe raiz quadrada de número negativo!");
        } else {
            const resultado = Math.sqrt(num);
            console.log(`Resultado: √${num} = ${resultado}`);
        };
    voltarMenu();
};

function elevar() {
    let base = parseInt(prompt("Digite a base: "));
    validarNumero(base);
    let expoente = parseInt(prompt("Digite o expoente: "));
    validarNumero(expoente);

    const resultado = Math.pow(base, expoente);
    console.log(`Resultado: ${base}^${expoente} = ${resultado}`);
    voltarMenu();
};

function porcentagem() {
    let num1 = parseFloat(prompt("Digite o valor: "));
    validarNumero(num1);
    let num2 = parseFloat(prompt("Digite a porcentagem (%): "));
    validarNumero(num2);

    const resultado = (num1 * num2) / 100;
    console.log(`${num2}% de ${num1} é: ${resultado}`);
    voltarMenu();
};

function validarNumero(input) {
    if (isNaN(input) === true){
        console.log("Você não digitou um número!");
    };
}

function voltarMenu(){
    prompt("Precione enter para voltar ao menu!");
    limparTexto();
    menuCalculadora();
};

function limparTexto() {
    console.clear();
}

menuCalculadora();

// let teste = prompt('teste123');
// console.log(isNaN(teste));