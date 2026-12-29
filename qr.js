// Gerador de QR Code sem biblioteca externa. Autor: Klinger M.
//
// Modo byte, versões 1 a 10. Nível M até 213 bytes e nível L até 271.

const QR = (() => {
  // Versão: [correção por bloco, [quantidade de blocos, dados por bloco], ...]
  const TABELA = {
    L: [null, [7, [1, 19]], [10, [1, 34]], [15, [1, 55]], [20, [1, 80]],
      [26, [1, 108]], [18, [2, 68]], [20, [2, 78]], [24, [2, 97]],
      [30, [2, 116]], [18, [2, 68], [2, 69]]],
    M: [null, [10, [1, 16]], [16, [1, 28]], [26, [1, 44]], [18, [2, 32]],
      [24, [2, 43]], [16, [4, 27]], [18, [4, 31]], [22, [2, 38], [2, 39]],
      [22, [3, 36], [2, 37]], [26, [4, 43], [1, 44]]]
  };
  const CENTROS = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34],
    [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

  const EXP = [];
  const LOG = [];
  for (let i = 0, x = 1; i < 255; i++) {
    EXP[i] = EXP[i + 255] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  const vezes = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

  function correcao(dados, quantidade) {
    let gerador = [1];
    for (let i = 0; i < quantidade; i++) {
      const novo = new Array(gerador.length + 1).fill(0);
      gerador.forEach((coef, j) => {
        novo[j] ^= coef;
        novo[j + 1] ^= vezes(coef, EXP[i]);
      });
      gerador = novo;
    }
    const resto = new Array(quantidade).fill(0);
    for (const byte of dados) {
      const fator = byte ^ resto.shift();
      resto.push(0);
      for (let i = 0; i < quantidade; i++) {
        resto[i] ^= vezes(gerador[i + 1], fator);
      }
    }
    return resto;
  }

  const totalDados = ([, ...grupos]) =>
    grupos.reduce((soma, [blocos, tamanho]) => soma + blocos * tamanho, 0);
  const cabe = (versao, nivel) =>
    Math.floor((totalDados(TABELA[nivel][versao]) * 8 - 4 -
      (versao < 10 ? 8 : 16)) / 8);

  function codificar(bytes, versao, nivel) {
    const [porBloco, ...grupos] = TABELA[nivel][versao];
    const total = totalDados(TABELA[nivel][versao]);
    const bits = [];
    const por = (valor, largura) => {
      for (let i = largura - 1; i >= 0; i--) bits.push((valor >> i) & 1);
    };
    por(4, 4);
    por(bytes.length, versao < 10 ? 8 : 16);
    bytes.forEach(byte => por(byte, 8));
    por(0, Math.min(4, total * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    const palavras = [];
    for (let i = 0; i < bits.length; i += 8) {
      palavras.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    }
    for (let i = 0; palavras.length < total; i++) {
      palavras.push(i % 2 ? 0x11 : 0xec);
    }
    const blocos = [];
    let inicio = 0;
    for (const [quantidade, tamanho] of grupos) {
      for (let i = 0; i < quantidade; i++) {
        blocos.push(palavras.slice(inicio, inicio += tamanho));
      }
    }
    const extras = blocos.map(bloco => correcao(bloco, porBloco));
    const saida = [];
    const maior = Math.max(...blocos.map(bloco => bloco.length));
    for (let i = 0; i < maior; i++) {
      blocos.forEach(bloco => { if (i < bloco.length) saida.push(bloco[i]); });
    }
    for (let i = 0; i < porBloco; i++) {
      extras.forEach(extra => saida.push(extra[i]));
    }
    return saida.flatMap(byte =>
      [7, 6, 5, 4, 3, 2, 1, 0].map(i => (byte >> i) & 1));
  }

  // A base guarda os desenhos fixos. Casa vazia (null) recebe dado.
  function montarBase(versao) {
    const n = versao * 4 + 17;
    const base = Array.from({length: n}, () => new Array(n).fill(null));
    const marcar = (x, y, valor) => {
      if (x >= 0 && y >= 0 && x < n && y < n) base[y][x] = valor;
    };
    for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) {
      for (let dy = -4; dy <= 4; dy++) {
        for (let dx = -4; dx <= 4; dx++) {
          const d = Math.max(Math.abs(dx), Math.abs(dy));
          marcar(cx + dx, cy + dy, d === 2 || d === 4 ? 0 : 1);
        }
      }
    }
    for (let i = 8; i < n - 8; i++) {
      marcar(i, 6, i % 2 ? 0 : 1);
      marcar(6, i, i % 2 ? 0 : 1);
    }
    const centros = CENTROS[versao];
    const fim = centros[centros.length - 1];
    for (const cy of centros) {
      for (const cx of centros) {
        if ((cx === 6 && cy === 6) || (cx === 6 && cy === fim) ||
            (cx === fim && cy === 6)) continue;
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            marcar(cx + dx, cy + dy,
              Math.max(Math.abs(dx), Math.abs(dy)) === 1 ? 0 : 1);
          }
        }
      }
    }
    for (let i = 0; i < 9; i++) {
      if (base[8][i] === null) base[8][i] = 0;
      if (base[i][8] === null) base[i][8] = 0;
    }
    for (let i = 0; i < 8; i++) base[8][n - 1 - i] = base[n - 1 - i][8] = 0;
    if (versao >= 7) {
      let resto = versao;
      for (let i = 0; i < 12; i++) resto = (resto << 1) ^ ((resto >> 11) * 0x1f25);
      const bits = (versao << 12) | resto;
      for (let i = 0; i < 18; i++) {
        const a = Math.floor(i / 3);
        const b = n - 11 + i % 3;
        base[a][b] = base[b][a] = (bits >> i) & 1;
      }
    }
    return base;
  }

  const MASCARAS = [
    (x, y) => (x + y) % 2 === 0,
    (x, y) => y % 2 === 0,
    x => x % 3 === 0,
    (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
    (x, y) => (x * y) % 2 + (x * y) % 3 === 0,
    (x, y) => ((x * y) % 2 + (x * y) % 3) % 2 === 0,
    (x, y) => ((x + y) % 2 + (x * y) % 3) % 2 === 0
  ];

  function escreverFormato(matriz, mascara, nivel) {
    const n = matriz.length;
    const dados = ((nivel === 'L' ? 1 : 0) << 3) | mascara;
    let resto = dados;
    for (let i = 0; i < 10; i++) resto = (resto << 1) ^ ((resto >> 9) * 0x537);
    const bits = ((dados << 10) | resto) ^ 0x5412;
    [0, 1, 2, 3, 4, 5, 7, 8].forEach((x, i) => {
      matriz[8][x] = (bits >> (14 - i)) & 1;
    });
    [0, 1, 2, 3, 4, 5, 7].forEach((y, i) => {
      matriz[y][8] = (bits >> i) & 1;
    });
    for (let i = 0; i < 8; i++) matriz[8][n - 8 + i] = (bits >> (7 - i)) & 1;
    for (let i = 0; i < 7; i++) matriz[n - 7 + i][8] = (bits >> (8 + i)) & 1;
    matriz[n - 8][8] = 1;
  }

  function penalidade(matriz) {
    const n = matriz.length;
    const linhas = matriz.concat(matriz.map((_, x) => matriz.map(l => l[x])))
      .map(linha => linha.join(''));
    let pontos = 0;
    for (const linha of linhas) {
      for (const trecho of linha.match(/0{5,}|1{5,}/g) || []) {
        pontos += trecho.length - 2;
      }
      for (let i = 0; i <= n - 11; i++) {
        const parte = linha.slice(i, i + 11);
        if (parte === '10111010000' || parte === '00001011101') pontos += 40;
      }
    }
    let escuros = 0;
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const cor = matriz[y][x];
        escuros += cor;
        if (x + 1 < n && y + 1 < n && cor === matriz[y][x + 1] &&
            cor === matriz[y + 1][x] && cor === matriz[y + 1][x + 1]) pontos += 3;
      }
    }
    const parte = Math.floor(escuros * 100 / (n * n));
    return pontos + Math.floor(Math.abs(parte - 50) / 5) * 10;
  }

  function matriz(texto) {
    const bytes = [...new TextEncoder().encode(texto)];
    const nivel = bytes.length > cabe(10, 'M') ? 'L' : 'M';
    let versao = 1;
    while (versao <= 10 && bytes.length > cabe(versao, nivel)) versao++;
    if (versao > 10) return null;
    const bits = codificar(bytes, versao, nivel);
    const base = montarBase(versao);
    const n = base.length;
    const cheia = base.map(linha => linha.slice());
    let i = 0;
    let subindo = true;
    for (let coluna = n - 1; coluna > 0; coluna -= 2) {
      if (coluna === 6) coluna--;
      for (let k = 0; k < n; k++) {
        const y = subindo ? n - 1 - k : k;
        for (const x of [coluna, coluna - 1]) {
          if (base[y][x] === null) cheia[y][x] = bits[i++] || 0;
        }
      }
      subindo = !subindo;
    }
    let melhor = null;
    let menor = Infinity;
    MASCARAS.forEach((inverte, numero) => {
      const tentativa = cheia.map((linha, y) => linha.map((valor, x) =>
        base[y][x] === null && inverte(x, y) ? valor ^ 1 : valor));
      escreverFormato(tentativa, numero, nivel);
      const pontos = penalidade(tentativa);
      if (pontos < menor) {
        menor = pontos;
        melhor = tentativa;
      }
    });
    return melhor;
  }

  function svg(texto) {
    const m = matriz(texto);
    if (!m) return '';
    const n = m.length + 8;
    let tracos = '';
    m.forEach((linha, y) => linha.forEach((valor, x) => {
      if (valor) tracos += 'M' + (x + 4) + ' ' + (y + 4) + 'h1v1h-1z';
    }));
    return '<svg viewBox="0 0 ' + n + ' ' + n + '" role="img" ' +
      'aria-label="QR Code do cartão" shape-rendering="crispEdges">' +
      '<path fill="#fff" d="M0 0h' + n + 'v' + n + 'H0z"/>' +
      '<path fill="#111" d="' + tracos + '"/></svg>';
  }

  return {matriz, svg};
})();

if (typeof module !== 'undefined') module.exports = QR;
