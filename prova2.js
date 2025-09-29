const readline = require('readline-sync');

let tabela = []; 

const linhas = 3;
const colunas = 3;
let contador = 1; 

console.log("Preencha a matriz com 9 valores:");

for (let i = 0; i < linhas; i++) {
    tabela[i] = []; 
    
    for (let j = 0; j < colunas; j++) {
        
        let valor = readline.questionInt(`Insira o ${contador} valor: `);
        
        tabela[i][j] = valor;
        
        contador++;
    }
}

console.log("\n Matriz Preenchida!");
console.table(tabela);

let rodando = true;

while (rodando) {
    
    console.log(`\n** Opções:`);
    console.log(` 1 - Retorna o somatório de todos os elementos da linha 1.`);
    console.log(` 2 - Retorna multiplicação da diagonal principal da matriz.`);
    console.log(` 3 - Quantidade de números pares na matriz.`);
    console.log(` 4 - Encerrar programa.`);

    let opcao = readline.questionInt(`\nInsira a opcao desejada: `);


    switch (opcao) { 
        
        case 1:
            let somaLinha1 = 0; 
            let linhaParaSomar = tabela[1];
            for (let j = 0; j < linhaParaSomar.length; j++) {
            somaLinha1 += linhaParaSomar[j];}
            console.log(`\n**O somatório dos elementos da linha 1 é: ${somaLinha1}`);
            break; 
            
        case 2:
            let multDiagonal = tabela[0][0] * tabela[1][1] * tabela[2][2];
            console.log(`\n** A multiplicação da diagonal (${tabela[0][0]} * ${tabela[1][1]} * ${tabela[2][2]}) é: ${multDiagonal}`);
            break;
            
        case 3:
            let pares = 0;
            for (let i = 0; i < linhas; i++) {
                for (let j = 0; j < colunas; j++) {
                    if (tabela[i][j] % 2 === 0) {
                        pares++;
                    }
                }
            }
            console.log(`\n** A quantidade de números pares na matriz é: ${pares}`);
            break;
            
        case 4:
            console.log('\nPrograma encerrado!');
            rodando = false;
            break;
            
        default:
            console.log('\nOpção inválida. Por favor, escolha um número de 1 a 4.');
    }
    
}