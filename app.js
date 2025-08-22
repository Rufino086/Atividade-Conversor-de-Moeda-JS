const readline = require('readline');
const conversor = require('./conversor');
const mensagens = require('./mensagens');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function perguntarValor() {
    rl.question(mensagens.mensagemValor(), (respostaValor) => {
        if (respostaValor.toLowerCase() === 'sair') {
            console.log('Aplicação encerrada.');
            rl.close();
            return;
        }

        const valor = parseFloat(respostaValor);

        if (isNaN(valor)) {
            console.log('Por favor, digite um número válido.');
            return perguntarValor();
        }

        rl.question(mensagens.mensagemMoeda(), (respostaMoeda) => {
            const moeda = respostaMoeda.toUpperCase();

            let valorConvertido;
            if (moeda === 'USD') {
                valorConvertido = conversor.converterParaUSD(valor);
            } else if (moeda === 'EUR') {
                valorConvertido = conversor.converterParaEUR(valor);
            } else {
                console.log('Moeda inválida. Use USD ou EUR.');
                return perguntarValor();
            }

            console.log(mensagens.mensagemResultado(valor, valorConvertido, moeda));
            perguntarValor();
        });
    });
}

perguntarValor();
