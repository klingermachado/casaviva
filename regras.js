// Regras do cadastro, do cartão e da etiqueta, sem nada de tela.
// Autor: Klinger M.

const VAZIO = {pessoas: [], contatos: [], itens: [], casa: {}};

const CASA = {
  desligar_agua: 'Onde desliga a água',
  desligar_luz: 'Onde desliga a luz',
  desligar_gas: 'Onde desliga o gás',
  chave_reserva: 'Quem tem a chave reserva',
  vizinho_confianca: 'Vizinho de confiança',
  ponto_encontro: 'Ponto de encontro da família',
  endereco: 'Endereço da casa'
};
const LISTAS = {
  pessoas: {
    titulo: 'Pessoas', novo: 'Adicionar pessoa', menu: 'pessoas',
    campos: [
      ['nome', 'Nome'],
      ['tipo', 'Tipo'],
      ['alergia', 'Alergia'],
      ['remédio', 'Remédio'],
      ['observacao', 'Observação', 'Aparece no cartão. Não escreva escola nem endereço.'],
      ['quem_busca', 'Quem busca', 'Em ordem']
    ]
  },
  contatos: {
    titulo: 'Contatos', novo: 'Adicionar contato', menu: 'contatos',
    campos: [
      ['nome', 'Nome'],
      ['telefone', 'Telefone', 'Com DDD'],
      ['relacao', 'Quem é', 'Mãe, avó, vizinha'],
      ['prioridade', 'Ordem de ligação', '1 é o primeiro. Os dois primeiros saem no cartão.']
    ]
  },
  itens: {
    titulo: 'Onde fica', novo: 'Adicionar item', menu: 'mais',
    campos: [
      ['nome', 'O que é'],
      ['categoria', 'Categoria', 'Documento, remédio, garantia'],
      ['onde_fica', 'Onde fica'],
      ['vence_em', 'Vence em'],
      ['observacao', 'Observação']
    ]
  }
};

// Aceita também a cópia feita pela versão antiga, em Python.
function conferir(documento) {
  const listas = Object.keys(LISTAS);
  if (!documento || typeof documento !== 'object' ||
      !listas.every(nome => Array.isArray(documento[nome]))) {
    throw new Error('Este arquivo não é uma cópia do CasaViva.');
  }
  const limpo = {casa: {}};
  for (const nome of listas) {
    // Cada registro mantém o número, senão um cartão abriria outra pessoa.
    const usados = new Set();
    const numero = id => {
      let livre = Number.isInteger(id) && id > 0 ? id : 1;
      while (usados.has(livre)) livre++;
      usados.add(livre);
      return livre;
    };
    limpo[nome] = documento[nome]
      .filter(registro => registro && typeof registro === 'object')
      .map(registro => {
        const novo = {id: numero(registro.id)};
        for (const [campo] of LISTAS[nome].campos) {
          novo[campo] = String(registro[campo] ?? '');
        }
        if (registro.exemplo === true) novo.exemplo = true;
        return novo;
      });
  }
  for (const campo in CASA) {
    limpo.casa[campo] = String((documento.casa || {})[campo] ?? '');
  }
  return limpo;
}

const soNumero = valor => String(valor ?? '').replace(/[^0-9+]/g, '');

function emOrdem(contatos) {
  const ordem = contato => parseInt(contato.prioridade, 10) || 99;
  return contatos.slice().sort((a, b) => ordem(a) - ordem(b) || a.id - b.id);
}

function textoCartao(pessoa, contatos) {
  const linhas = ['CASAVIVA EMERGÊNCIA', pessoa.nome];
  if (pessoa.alergia) linhas.push('Alergia: ' + pessoa.alergia);
  if (pessoa['remédio']) linhas.push('Remédio: ' + pessoa['remédio']);
  if (pessoa.observacao) linhas.push(pessoa.observacao);
  for (const c of emOrdem(contatos).slice(0, 2)) {
    linhas.push('Ligar ' + c.nome + (c.relacao ? ' (' + c.relacao + ')' : '') +
      ': ' + c.telefone);
  }
  linhas.push('192 SAMU, 193 Bombeiros, 190 Polícia');
  return linhas.join('\n');
}

// O link da etiqueta leva o cartão depois do sinal #. O navegador não envia
// essa parte ao servidor, então o dado fica só entre a etiqueta e o celular.
function linkEtiqueta(endereco, pessoa, contatos) {
  const partes = new URLSearchParams();
  const por = (chave, valor) => { if (valor) partes.set(chave, valor); };
  por('n', pessoa.nome);
  por('a', pessoa.alergia);
  por('r', pessoa['remédio']);
  por('o', pessoa.observacao);
  emOrdem(contatos).slice(0, 2).forEach((c, i) => {
    por('c' + (i + 1), c.nome);
    por('q' + (i + 1), c.relacao);
    por('t' + (i + 1), c.telefone);
  });
  return endereco.split('#')[0].split('?')[0] + '#ficha?' + partes;
}

function lerEtiqueta(hash) {
  if (!hash.startsWith('#ficha?')) return null;
  const partes = new URLSearchParams(hash.slice(7));
  const ler = chave => partes.get(chave) || '';
  if (!ler('n')) return null;
  return {
    pessoa: {nome: ler('n'), alergia: ler('a'), 'remédio': ler('r'), observacao: ler('o')},
    contatos: [1, 2].filter(i => ler('t' + i)).map(i => ({
      id: i, prioridade: String(i), nome: ler('c' + i), relacao: ler('q' + i),
      telefone: ler('t' + i)
    }))
  };
}

// Palavras e números que não deveriam ir para um cartão que qualquer um lê.
function dadoSensivel(texto) {
  const achado = String(texto || '').match(new RegExp(
    '(escola|col[eé]gio|creche|turma|endere[cç]o|\\brua\\b|avenida|bairro|' +
    'apartamento|\\bapto|\\bcep\\b|\\bcpf\\b|\\brg\\b|senha|chave|\\d{5,})', 'i'));
  return achado ? achado[0] : '';
}

// Cada etiqueta perde alguns bytes para o próprio formato.
function etiquetaQueServe(link) {
  const bytes = new TextEncoder().encode(link).length + 12;
  if (bytes <= 504) return 'NTAG215';
  return bytes <= 888 ? 'NTAG216' : '';
}

function temExemplo(casa, exemplo) {
  return Object.keys(LISTAS).some(nome => casa[nome].some(r => r.exemplo)) ||
    Object.keys(CASA).some(campo =>
      casa.casa[campo] && casa.casa[campo] === exemplo.casa[campo]);
}

// Tira só a família inventada. O que a pessoa cadastrou continua.
function semExemplo(casa, exemplo) {
  const limpa = {casa: {}};
  for (const nome in LISTAS) limpa[nome] = casa[nome].filter(r => !r.exemplo);
  for (const campo in CASA) {
    const valor = casa.casa[campo] || '';
    limpa.casa[campo] = valor === exemplo.casa[campo] ? '' : valor;
  }
  return limpa;
}

if (typeof module !== 'undefined') {
  module.exports = {VAZIO, CASA, LISTAS, conferir, soNumero, emOrdem, textoCartao,
    linkEtiqueta, lerEtiqueta, dadoSensivel, etiquetaQueServe, temExemplo, semExemplo};
}
