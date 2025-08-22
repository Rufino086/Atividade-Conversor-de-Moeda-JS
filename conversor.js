const USD_RATE = 5.07;
const EUR_RATE = 5.45;

function converterParaUSD(valorBRL) {
    const resultado = valorBRL / USD_RATE;
    return resultado.toFixed(2);
}

function converterParaEUR(valorBRL) {
    const resultado = valorBRL / EUR_RATE;
    return resultado.toFixed(2);
}

module.exports = {
    converterParaUSD,
    converterParaEUR
};
