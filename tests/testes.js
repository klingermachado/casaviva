// Testes do CasaViva. Autor: Klinger M.
// Rodar na pasta do projeto: node tests/testes.js

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const regras = require('../regras.js');
const QR = require('../qr.js');
const {PLANOS, EXEMPLO} = require('../dados.js');
const SITE = 'https://exemplo.com/casaviva/';
let total = 0;

function teste(nome, conferir) {
  conferir();
  total++;
  console.log('ok: ' + nome);
}

const casa = () => regras.conferir(JSON.parse(JSON.stringify(EXEMPLO)));

teste('arquivos guardados para uso sem internet existem', () => {
  const lista = fs.readFileSync(path.join(raiz, 'sw.js'), 'utf8')
    .match(/ARQUIVOS = \[([^\]]*)\]/)[1].match(/'[^']+'/g).map(a => a.slice(1, -1));
  lista.forEach(a => assert.ok(fs.existsSync(path.join(raiz, a)), a));
  const pagina = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
  for (const [, arquivo] of pagina.matchAll(/<script src="([^"]+)"/g)) {
    assert.ok(lista.includes(arquivo), arquivo + ' falta no sw.js');
  }
});

teste('fotos ligadas existem na pasta', () => {
  const codigo = fs.readFileSync(path.join(raiz, 'fotos.js'), 'utf8');
  const fotos = new Function(codigo + '; return FOTOS;')();
  Object.values(fotos).forEach(f => assert.ok(fs.existsSync(path.join(raiz, f)), f));
});

teste('manifesto permite instalar', () => {
  const m = JSON.parse(fs.readFileSync(path.join(raiz, 'manifest.webmanifest'), 'utf8'));
  assert.strictEqual(m.display, 'standalone');
  m.icons.forEach(i => assert.ok(fs.existsSync(path.join(raiz, i.src))));
});

teste('planos têm passos e mandam ligar na hora', () => {
  assert.strictEqual(PLANOS.length, 7);
  PLANOS.forEach(p => assert.ok(p.passos.length >= 5, p.titulo));
  assert.ok(PLANOS[0].passos.some(p => p.includes('Ligue 190 agora')));
  assert.ok(PLANOS[1].passos[0].includes('Ligue 192'));
});

teste('etiqueta vai e volta sem perder nada', () => {
  const c = casa();
  c.pessoas[0].observacao = 'Usa óculos & aparelho #2 <b>?';
  const link = regras.linkEtiqueta(SITE + '?x=1#cartao-1', c.pessoas[0], c.contatos);
  const lida = regras.lerEtiqueta(new URL(link).hash);
  for (const campo of ['nome', 'alergia', 'remédio', 'observacao']) {
    assert.strictEqual(lida.pessoa[campo], c.pessoas[0][campo]);
  }
  assert.deepStrictEqual(lida.contatos.map(x => x.telefone),
    ['11 90000-0001', '11 90000-0002']);
  assert.strictEqual(regras.etiquetaQueServe(link), 'NTAG215');
});

teste('etiqueta não envia dado ao servidor', () => {
  const c = casa();
  const link = new URL(regras.linkEtiqueta(SITE, c.pessoas[0], c.contatos));
  assert.strictEqual(link.origin + link.pathname + link.search, SITE);
});

teste('cartão e etiqueta não mostram quem busca nem endereço', () => {
  const c = casa();
  const tudo = regras.textoCartao(c.pessoas[0], c.contatos) +
    decodeURIComponent(regras.linkEtiqueta(SITE, c.pessoas[0], c.contatos));
  assert.ok(!tudo.includes('Marta') && !tudo.includes(EXEMPLO.casa.endereco));
});

teste('apagar exemplo mantém o que a pessoa cadastrou', () => {
  const c = casa();
  assert.ok(regras.temExemplo(c, EXEMPLO));
  c.pessoas.push({id: 9, nome: 'Real'});
  c.casa.desligar_agua = 'na garagem';
  const limpa = regras.semExemplo(c, EXEMPLO);
  assert.deepStrictEqual(limpa.pessoas.map(p => p.nome), ['Real']);
  assert.strictEqual(limpa.contatos.length, 0);
  assert.strictEqual(limpa.casa.desligar_agua, 'na garagem');
  assert.strictEqual(limpa.casa.chave_reserva, '');
  assert.ok(!regras.temExemplo(limpa, EXEMPLO));
});

teste('cópia volta igual e arquivo errado é recusado', () => {
  const c = casa();
  assert.deepStrictEqual(regras.conferir(JSON.parse(JSON.stringify(c))), c);
  for (const ruim of [null, [], {}, {pessoas: 'x'}]) {
    assert.throws(() => regras.conferir(ruim));
  }
});

teste('número de cada pessoa não muda ao reabrir', () => {
  const c = casa();
  c.pessoas = c.pessoas.slice(1);
  assert.strictEqual(regras.conferir(c).pessoas[0].id, 2);
  c.pessoas = [{id: 2, nome: 'a'}, {id: 2, nome: 'b'}, {nome: 'c'}];
  assert.strictEqual(new Set(regras.conferir(c).pessoas.map(p => p.id)).size, 3);
});

teste('contatos saem na ordem de ligação', () => {
  const ordem = regras.emOrdem([{id: 1, prioridade: ''}, {id: 2, prioridade: '2'},
    {id: 3, prioridade: '1'}]).map(c => c.id);
  assert.deepStrictEqual(ordem, [3, 2, 1]);
});

teste('QR tem o tamanho certo e recusa texto grande demais', () => {
  assert.strictEqual(QR.matriz('CASAVIVA').length, 21);
  assert.strictEqual(QR.matriz('x'.repeat(271)).length, 57);
  assert.strictEqual(QR.matriz('x'.repeat(272)), null);
});

console.log(total + ' testes passaram');
