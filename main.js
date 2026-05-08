import { obterPercentual } from './verificaComissao.js';
import { calcular } from './calculaComissao.js';

const valorVenda = 8500.00;

const percentual = obterPercentual(valorVenda);
const valorComissao = calcular(valorVenda, percentual);

console.log(`Venda: R$ ${valorVenda.toFixed(2)}`);
console.log(`Comissão (${percentual * 100}%): R$ ${valorComissao.toFixed(2)}`);