function mensagemValor() {
    return 'Digite o valor em reais (ou "sair" para encerrar): ';
}

function mensagemMoeda() {
    return 'Converter para (USD/EUR): ';
}

function mensagemResultado(valorBRL, valorConvertido, moeda) {
    return `Resultado: R$${Number(valorBRL).toFixed(2)} = ${moeda === 'USD' ? '$' : '€'}${valorConvertido} ${moeda}`;
}

module.exports = {
    mensagemValor,
    mensagemMoeda,
    mensagemResultado
};
