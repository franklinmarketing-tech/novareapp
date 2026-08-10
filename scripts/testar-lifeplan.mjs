/**
 * O motor do plano de vida, na parte que mais importa: o imposto.
 *
 * Até 2026 a projeção rendia BRUTO — prometia um patrimônio que o cliente
 * nunca teria na conta. Este teste trava a conta certa.
 *
 * Rodar: node --experimental-strip-types scripts/testar-lifeplan.mjs
 */
import {
  rentRealLiquida,
  INFLACAO_PADRAO_PCT,
  IR_LONGO_PRAZO_PCT,
} from "../src/lib/lifeplan.ts";

let falhas = 0;
const eq = (nome, obtido, esperado, tol = 0.01) => {
  const ok = Math.abs(Number(obtido) - Number(esperado)) <= tol;
  if (!ok) falhas++;
  console.log(
    `${ok ? "OK   " : "FALHA"}  ${nome.padEnd(50)} ${Number(obtido).toFixed(4)}` +
      (ok ? "" : `  (esperado ${esperado})`),
  );
};

console.log("--- rentabilidade real líquida de imposto ---");
// O IR morde o ganho NOMINAL. Com 4% real e 4,5% de inflação, o nominal é
// 8,68%; 15% de imposto derrubam para 7,378%; de volta a real, 2,754%.
eq("4% real bruto vira 2,75% líquido", rentRealLiquida(4), 2.7541);
eq("6% real bruto vira 4,45% líquido", rentRealLiquida(6), 4.4541);
eq("8% real bruto vira 6,15% líquido", rentRealLiquida(8), 6.1541);
eq("alíquota zero devolve a taxa cheia", rentRealLiquida(4, 4.5, 0), 4);

// Inflação alta aumenta a base tributável sem aumentar o ganho real: o
// imposto morde mais fundo. É contraintuitivo e precisa ficar travado.
const comInflacaoAlta = rentRealLiquida(4, 9, 15);
const comInflacaoBaixa = rentRealLiquida(4, 3, 15);
eq(
  "inflação maior morde mais o ganho real",
  comInflacaoAlta < comInflacaoBaixa ? 1 : 0,
  1,
);

eq("padrões: 4,5% de inflação", INFLACAO_PADRAO_PCT, 4.5);
eq("padrões: 15% de IR (acima de 720 dias)", IR_LONGO_PRAZO_PCT, 15);

console.log("\n--- o tamanho do estrago em 30 anos ---");
const bruto = 100000 * Math.pow(1.04, 30);
const liquido = 100000 * Math.pow(1 + rentRealLiquida(4) / 100, 30);
console.log(`  sem IR (como era):  R$ ${bruto.toFixed(0)}`);
console.log(`  com IR (correto):   R$ ${liquido.toFixed(0)}`);
console.log(`  o plano prometia R$ ${(bruto - liquido).toFixed(0)} a mais`);
eq("a diferença passa de 30% em 30 anos", (bruto - liquido) / bruto > 0.3 ? 1 : 0, 1);

console.log(falhas ? `\n${falhas} FALHARAM` : "\nTUDO CERTO");
process.exit(falhas ? 1 : 0);
