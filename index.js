// Instale o prompt-sync primeiro: npm install prompt-sync
const prompt = require('prompt-sync')();

// Função para limpar o console
function limparTexto() {
    console.clear();
}

// Função de Adição
function somar() {
    console.log("\n=== ADIÇÃO ===");
    const num1 = parseFloat(prompt("Digite o primeiro número: "));
    const num2 = parseFloat(prompt("Digite o segundo número: "));
    
    const resultado = num1 + num2;
    console.log(`\n✅ Resultado: ${num1} + ${num2} = ${resultado}`);
    
    voltarMenu();
}

// Função de Subtração
function subtrair() {
    console.log("\n=== SUBTRAÇÃO ===");
    const num1 = parseFloat(prompt("Digite o primeiro número: "));
    const num2 = parseFloat(prompt("Digite o segundo número: "));
    
    const resultado = num1 - num2;
    console.log(`\n✅ Resultado: ${num1} - ${num2} = ${resultado}`);
    
    voltarMenu();
}

// Função de Multiplicação
function multiplicar() {
    console.log("\n=== MULTIPLICAÇÃO ===");
    const num1 = parseFloat(prompt("Digite o primeiro número: "));
    const num2 = parseFloat(prompt("Digite o segundo número: "));
    
    const resultado = num1 * num2;
    console.log(`\n✅ Resultado: ${num1} × ${num2} = ${resultado}`);
    
    voltarMenu();
}

// Função de Divisão
function dividir() {
    console.log("\n=== DIVISÃO ===");
    const num1 = parseFloat(prompt("Digite o primeiro número: "));
    const num2 = parseFloat(prompt("Digite o segundo número: "));
    
    if (num2 === 0) {
        console.log("\n❌ Erro: Não é possível dividir por zero!");
    } else {
        const resultado = num1 / num2;
        console.log(`\n✅ Resultado: ${num1} ÷ ${num2} = ${resultado}`);
    }
    
    voltarMenu();
}

// Função de Raiz Quadrada
function raiz() {
    console.log("\n=== RAIZ QUADRADA ===");
    const num = parseFloat(prompt("Digite o número: "));
    
    if (num < 0) {
        console.log("\n❌ Erro: Não existe raiz quadrada de número negativo!");
    } else {
        const resultado = Math.sqrt(num);
        console.log(`\n✅ Resultado: √${num} = ${resultado}`);
    }
    
    voltarMenu();
}

// Função de Potência
function elevar() {
    console.log("\n=== POTÊNCIA ===");
    const base = parseFloat(prompt("Digite a base: "));
    const expoente = parseFloat(prompt("Digite o expoente: "));
    
    const resultado = Math.pow(base, expoente);
    console.log(`\n✅ Resultado: ${base}^${expoente} = ${resultado}`);
    
    voltarMenu();
}

// Função para voltar ao menu
function voltarMenu() {
    prompt("\nPressione ENTER para voltar ao menu...");
    limparTexto();
    menuCalculadora();
}

// Menu Principal
function menuCalculadora() {
    console.log("\n╔════════════════════════╗");
    console.log("║   CALCULADORA BÁSICA   ║");
    console.log("╠════════════════════════╣");
    console.log("║ 1 - Adição            ║");
    console.log("║ 2 - Subtração         ║");
    console.log("║ 3 - Multiplicação     ║");
    console.log("║ 4 - Divisão           ║");
    console.log("║ 5 - Raiz Quadrada     ║");
    console.log("║ 6 - Potência          ║");
    console.log("║ 0 - SAIR              ║");
    console.log("╚════════════════════════╝");
    
    const opcao = prompt("\nDigite sua opção: ");
    const menu = parseInt(opcao);
    
    limparTexto();
    
    switch (menu) {
        case 1:
            somar();
            break;
        case 2:
            subtrair();
            break;
        case 3:
            multiplicar();
            break;
        case 4:
            dividir();
            break;
        case 5:
            raiz();
            break;
        case 6:
            elevar();
            break;
        case 0:
            limparTexto();
            console.log("\n👋 Encerrando a calculadora...");
            console.log("Até logo! 🧮\n");
            process.exit(0);
            break;
        default:
            console.log("\n❌ Opção inválida! Tente novamente.");
            prompt("Pressione ENTER para continuar...");
            limparTexto();
            menuCalculadora();
            break;
    }
}

// Iniciar a calculadora
limparTexto();
menuCalculadora();