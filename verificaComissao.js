export function obterPercentual(valorVenda) {
    if (valorVenda <= 5000) {
        return 0.05;
    } else if (valorVenda <= 10000) {
        return 0.07;
    } else {
        return 0.10;
    }
}