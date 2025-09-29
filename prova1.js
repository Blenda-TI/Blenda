const readline = require('readline-sync');

let cadeirasCinema = [['L','L', 'L', 'L'],['L','L', 'L', 'L'], ['L','L', 'L', 'L'], ['L','L', 'L', 'L']]
let continua = true;

while (continua) {

    console.table(cadeirasCinema);

    let coluna = readline.questionInt('Digite a coluna desejada: ')
    let fileira = readline.questionInt('Digite a fileira desejada: ')

    if (fileira >= 0 && fileira < 4 && 
        coluna >= 0 && coluna < 4) {

        if (cadeirasCinema[fileira][coluna] === "#") { 
            
            console.log(`\n** Lugar Indisponível!`);
            
        } else {
            
            cadeirasCinema[fileira][coluna] = "#";
            console.log(`\n** Ingresso comprado!`);
        }

    } else {
        console.log('\nERRO: Linha ou Coluna inválida. Por favor, use números de 0 a 3.');
    }
}