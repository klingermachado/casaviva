// Ilustrações do CasaViva, desenhadas em SVG. Autor: Klinger M.
//
// Cada veículo e cada cena é uma peça. Cores e formas são originais.

const COR = {
  tinta: '#16191d', branco: '#ffffff', vermelho: '#d3182a', vinho: '#8f0c18',
  escuro: '#5e0610', amarelo: '#ffd84d', azul: '#2f7fd6', ceu: '#8fd3ff',
  vidro: '#23364a', cinza: '#c9d1d9', pele: '#8d5a3b', pele2: '#f0b98d'
};

const roda = (x, y, r = 15) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${COR.tinta}"/>` +
  `<circle cx="${x}" cy="${y}" r="${r * .5}" fill="${COR.cinza}"/>` +
  `<circle cx="${x}" cy="${y}" r="${r * .17}" fill="${COR.tinta}"/>`;

const giroflex = (x, y, largura = 40) =>
  `<rect x="${x}" y="${y + 9}" width="${largura}" height="5" rx="2" fill="${COR.tinta}"/>` +
  `<path class="luz-a" d="M${x + 3} ${y + 9}v-4q0-5 5-5h${largura / 2 - 8}v9z" fill="#ff4a5c"/>` +
  `<path class="luz-b" d="M${x + largura / 2} ${y + 9}v-9h${largura / 2 - 8}q5 0 5 5v4z" fill="#4db5ff"/>`;

const xadrez = (x, y, vezes, lado, a, b) => {
  let saida = '';
  for (let i = 0; i < vezes; i++) {
    saida += `<path d="M${x + i * lado} ${y}h${lado}v${lado}h-${lado}z" fill="${i % 2 ? a : b}"/>` +
      `<path d="M${x + i * lado} ${y + lado}h${lado}v${lado}h-${lado}z" fill="${i % 2 ? b : a}"/>`;
  }
  return saida;
};

const VEICULOS = {
  // Todos cabem em 240 por 130 e andam para a direita.
  ambulancia: () => giroflex(112, 0, 44) +
    `<path d="M8 104V22q0-8 8-8h136v90z" fill="#fff"/>` +
    `<path d="M152 34h32q9 0 14 8l16 25q17 3 18 16v21h-80z" fill="#fff"/>` +
    `<path d="M152 14v90h-6V14z" fill="${COR.cinza}"/>` +
    `<path d="M162 43h20q6 0 9 5l12 20h-41z" fill="${COR.vidro}"/>` +
    `<path d="M170 43h8l-10 25h-6v-6z" fill="#fff" opacity=".22"/>` +
    xadrez(8, 74, 14, 10, COR.vermelho, COR.amarelo) +
    `<path d="M148 74h84v20h-84z" fill="${COR.vermelho}"/>` +
    `<path d="M20 24h32v20H20z" fill="${COR.vidro}"/><path d="M28 24h8L26 44h-6v-4z" fill="#fff" opacity=".22"/>` +
    `<text x="103" y="62" text-anchor="middle" font-family="Barlow,sans-serif" font-weight="800" font-size="40" fill="${COR.vermelho}">192</text>` +
    `<path d="M158 76h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M224 76h8v10h-8q-4-5 0-10z" fill="${COR.amarelo}"/>` +
    `<path d="M4 102h232v8q0 3-3 3H7q-3 0-3-3z" fill="${COR.tinta}"/>` +
    roda(46, 112, 17) + roda(190, 112, 17),

  bombeiros: () => giroflex(176, 8, 40) +
    `<path d="M4 20h158" stroke="${COR.cinza}" stroke-width="5"/><path d="M4 32h158" stroke="${COR.cinza}" stroke-width="5"/>` +
    `<path d="M14 20v12M32 20v12M50 20v12M68 20v12M86 20v12M104 20v12M122 20v12M140 20v12M156 20v12" stroke="${COR.cinza}" stroke-width="4"/>` +
    `<path d="M6 104V44q0-4 4-4h150v64z" fill="${COR.vermelho}"/>` +
    `<path d="M164 104V28q0-6 6-6h44q8 0 11 8l7 26v48z" fill="${COR.vermelho}"/>` +
    `<path d="M174 32h36q5 0 7 5l6 23h-49z" fill="${COR.vidro}"/><path d="M186 32h9l-14 28h-7v-4z" fill="#fff" opacity=".22"/>` +
    `<path d="M16 48h40v32H16zM62 48h40v32H62z" fill="${COR.cinza}"/>` +
    `<path d="M16 56h40M16 64h40M16 72h40M62 56h40M62 64h40M62 72h40" stroke="#97a3ae" stroke-width="2"/>` +
    `<circle cx="131" cy="64" r="16" fill="${COR.amarelo}"/><circle cx="131" cy="64" r="9" fill="none" stroke="${COR.vinho}" stroke-width="4"/>` +
    `<path d="M6 86h226v8H6z" fill="#fff"/>` +
    `<path d="M224 72h8v10h-8q-4-5 0-10z" fill="${COR.amarelo}"/>` +
    `<path d="M2 102h234v8q0 3-3 3H5q-3 0-3-3z" fill="${COR.tinta}"/>` +
    roda(42, 112, 17) + roda(80, 112, 17) + roda(196, 112, 17),

  policia: () => giroflex(98, 22, 40) +
    `<path d="M10 104V78q0-9 9-11l37-5 22-22q5-4 12-4h52q8 0 14 6l24 22 38 8q14 4 14 17v15z" fill="#fff"/>` +
    `<path d="M68 64l18-18q3-3 8-3h22v21zM124 43h18q5 0 9 4l19 17h-46z" fill="${COR.vidro}"/>` +
    `<path d="M10 78h222v14H10z" fill="#1f4f9e"/>` +
    `<path d="M10 85h222" stroke="${COR.amarelo}" stroke-width="3"/>` +
    `<path d="M222 72q10 4 10 12h-12z" fill="${COR.amarelo}"/>` +
    `<path d="M6 102h230v7q0 3-3 3H9q-3 0-3-3z" fill="${COR.tinta}"/>` +
    roda(54, 111, 18) + roda(186, 111, 18),

  defesa: () => giroflex(140, 18, 36) +
    `<path d="M8 104V66h96V104z" fill="#f28a1c"/><path d="M104 104V40q0-6 6-6h54q7 0 11 6l17 26 30 6q10 3 10 13v19z" fill="#f28a1c"/>` +
    `<path d="M114 44h22v24h-22zM143 44h19q4 0 6 3l13 21h-38z" fill="${COR.vidro}"/>` +
    `<path d="M8 80h224v11H8z" fill="#1f4f9e"/><path d="M8 60h96v7H8z" fill="${COR.tinta}"/>` +
    `<path d="M20 60V46h22v14M50 60V50h34v10" fill="none" stroke="${COR.tinta}" stroke-width="5"/>` +
    `<path d="M222 76h10v9h-10q-4-4 0-9z" fill="${COR.amarelo}"/>` +
    `<path d="M4 102h232v7q0 3-3 3H7q-3 0-3-3z" fill="${COR.tinta}"/>` +
    roda(50, 111, 18) + roda(188, 111, 18)
};

const foto = (nome, classe) =>
  `<img class="${classe} foto" src="${FOTOS[nome]}" alt="">`;

function veiculo(nome) {
  if (FOTOS[nome]) return foto(nome, 'veiculo');
  return `<svg class="veiculo" viewBox="0 0 240 130" aria-hidden="true">${VEICULOS[nome]()}</svg>`;
}

// Prédios ao fundo. A lista é [x, largura, altura].
const predios = (lista, base, cor, janela) => lista.map(([x, l, a]) => {
  let luzes = '';
  if (janela) {
    for (let i = 0; i < 6; i++) {
      const jx = x + 8 + ((i * 17 + x * 3) % Math.max(1, l - 20));
      const jy = base - a + 12 + ((i * 23 + l) % Math.max(1, a - 34));
      luzes += `<path d="M${Math.round(jx)} ${Math.round(jy)}h6v8h-6z" fill="${janela}"/>`;
    }
  }
  return `<path d="M${x} ${base}V${base - a}h${l}V${base}z" fill="${cor}"/>` + luzes;
}).join('');

// Criança acenando, com a mochila. Cabe em 60 por 90, pés em y=90.
const crianca = (camisa = COR.amarelo) =>
  `<path d="M13 40h12v26H13z" fill="${COR.azul}"/>` +
  `<path d="M24 66h7v20h-7zM36 66h7v20h-7z" fill="${COR.vidro}"/>` +
  `<path d="M21 85h11v5H19q0-4 2-5zM35 85h11q2 1 2 5H35z" fill="${COR.tinta}"/>` +
  `<path d="M21 42q0-6 6-6h13q6 0 6 6v27H21z" fill="${camisa}"/>` +
  `<path class="aceno" d="M43 41L55 19" stroke="${COR.pele}" stroke-width="7" stroke-linecap="round"/>` +
  `<path d="M24 41L17 58" stroke="${COR.pele}" stroke-width="7" stroke-linecap="round"/>` +
  `<path d="M30 32h7v6h-7z" fill="${COR.pele}"/><circle cx="33" cy="21" r="13" fill="${COR.pele}"/>` +
  `<path d="M20 21Q18 5 33 5t14 14q-9 1-14-6-4 7-13 8z" fill="${COR.tinta}"/>` +
  `<circle cx="29" cy="23" r="1.7" fill="${COR.tinta}"/><circle cx="38" cy="23" r="1.7" fill="${COR.tinta}"/>` +
  `<ellipse cx="33.5" cy="29" rx="2.6" ry="2.2" fill="${COR.escuro}"/>`;

const CENAS = {
  // Ambulância chegando à casa, com a criança pedindo ajuda na janela.
  chegada: () =>
    predios([[-520, 90, 110], [-420, 70, 150], [-340, 100, 90], [-230, 80, 135], [-140, 90, 100],
      [-40, 62, 120], [30, 50, 88], [88, 64, 142], [160, 54, 104], [222, 60, 128], [300, 70, 96],
      [380, 90, 120], [480, 70, 150], [560, 100, 100], [670, 80, 130], [760, 120, 90]], 196, '#a50d1b', '#c2303d') +
    predios([[-480, 120, 60], [-350, 80, 84], [-190, 110, 56], [-70, 74, 72], [14, 60, 50],
      [130, 70, 62], [420, 100, 66], [540, 90, 86], [700, 130, 58]], 196, '#870a16') +
    `<path d="M-600 194H1000V260H-600z" fill="${COR.tinta}"/>` +
    `<path d="M-600 227H1000" stroke="#4b545d" stroke-width="4" stroke-dasharray="26 20"/>` +
    // casa
    `<path d="M262 196V104l56-46 56 46v92z" fill="#fff3d6"/>` +
    `<path d="M346 66V46h14v32z" fill="#e4c98f"/>` +
    `<path d="M254 108l64-54 64 54" fill="none" stroke="${COR.tinta}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>` +
    `<path d="M334 196v-46h28v46z" fill="${COR.vermelho}"/><circle cx="356" cy="174" r="2.5" fill="${COR.amarelo}"/>` +
    `<path class="janela" d="M274 114h50v50h-50z" fill="${COR.amarelo}"/>` +
    `<svg x="274" y="108" width="50" height="56" viewBox="6 0 50 56">${crianca(COR.vermelho)}</svg>` +
    `<path d="M274 114h50v50h-50z" fill="none" stroke="${COR.tinta}" stroke-width="5"/>` +
    `<path d="M268 166h62" stroke="${COR.tinta}" stroke-width="7" stroke-linecap="round"/>` +
    // ambulância e facho
    `<path class="facho" d="M228 178L330 188V206H228z" fill="${COR.amarelo}" opacity=".3"/>` +
    `<g class="clarao" fill="#fff"><path d="M130 88L84 40h28z"/><path d="M146 88L170 38h26z"/></g>` +
    `<g class="chega"><g transform="translate(6 92)">${VEICULOS.ambulancia()}</g></g>`,

  'criança-perdida': () => fundo('#ffc928') +
    `<path d="M0 92h160v28H0z" fill="#e5a900"/>` +
    `<g fill="${COR.tinta}" opacity=".88"><path d="M6 0h34v52l-3 60H26l-3-50-4 50H8L4 52z"/><path d="M122 0h36v54l-4 58h-11l-3-48-5 48h-11l-4-58z"/></g>` +
    `<g transform="translate(47 14) scale(1.05)">${crianca(COR.vermelho)}</g>` +
    `<path d="M74 2v9M60 6l5 7M89 6l-5 7" stroke="${COR.vermelho}" stroke-width="4" stroke-linecap="round" transform="translate(6 -1)"/>`,

  'idoso-passando-mal': () => fundo('#d3182a') +
    `<path d="M0 98h160v22H0z" fill="${COR.vinho}"/>` +
    `<path d="M0 34h34l7-15 10 30 8-22 5 7h96" fill="none" stroke="#ff7d88" stroke-width="4" stroke-linejoin="round"/>` +
    // poltrona e pessoa
    `<path d="M88 34q0-9 9-9h20q10 0 10 10v66H88z" fill="#1f4f9e"/>` +
    `<path d="M46 72h72q12 0 12 11v19H46z" fill="${COR.azul}"/><path d="M52 101h7v9h-7zM117 101h7v9h-7z" fill="${COR.tinta}"/>` +
    `<path d="M72 80q-16-2-18 6v20h11V93h30q14 0 14-14l-2-18z" fill="${COR.vidro}"/><path d="M50 104h16v7H46q0-5 4-7z" fill="${COR.tinta}"/>` +
    `<path d="M80 52q1-8 10-8h10q11 1 11 12v26H82z" fill="#fff"/>` +
    `<path d="M106 53L103 72 88 64" fill="none" stroke="#e8edf2" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<circle cx="86" cy="63" r="5.5" fill="${COR.pele2}"/>` +
    `<g transform="rotate(-10 92 32)"><path d="M89 38h9v9h-9z" fill="${COR.pele2}"/><circle cx="92" cy="29" r="13" fill="${COR.pele2}"/>` +
    `<path d="M90 15q17-2 17 14 0 7-5 10-1-9-4-13-8-1-14-5 1-5 6-6z" fill="#eef1f4"/>` +
    `<path d="M81 29l5 1M90 30l5-1M84 38q4-3 7 0" stroke="${COR.tinta}" stroke-width="1.8" stroke-linecap="round" fill="none"/></g>`,

  'faltou-luz': () => fundo('#14263b') +
    `<circle cx="132" cy="24" r="11" fill="#dfe9f3"/><circle cx="127" cy="21" r="10" fill="#14263b"/>` +
    predios([[0, 30, 46], [28, 26, 70], [104, 28, 58], [134, 30, 40]], 100, '#0d1a2a') +
    `<path d="M0 100h160v20H0z" fill="#0a1420"/>` +
    `<path d="M50 88L160 26v82z" fill="${COR.amarelo}"/><path d="M50 88L160 48v44z" fill="#fff3bf"/>` +
    `<path d="M106 100V72l20-17 20 17v28z" fill="#0d1a2a"/><path d="M119 78h14v12h-14z" fill="#2b4058"/>` +
    `<g transform="rotate(-9 40 90)"><path d="M6 82h32v14H6q-4-7 0-14z" fill="${COR.vermelho}"/><path d="M37 78l14-5v32l-14-5z" fill="${COR.cinza}"/><path d="M20 82h9v5h-9z" fill="#fff"/></g>`,

  vazamento: () => fundo('#27a3dd') +
    `<path d="M0 100q20-9 40 0t40 0 40 0 40 0v20H0z" fill="#0f6fae"/><path d="M0 108q20-7 40 0t40 0 40 0 40 0v12H0z" fill="#0b5588"/>` +
    `<path d="M80 40Q60 20 34 30q-16 8-18 36M80 40q16-24 44-14 18 8 20 40M80 42Q64 40 54 62l-4 36M80 42q14-4 24 18l6 38" fill="none" stroke="#d9f3ff" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M-4 40h72v20H-4zM92 40h72v20H92z" fill="${COR.cinza}"/><path d="M-4 54h72v6H-4zM92 54h72v6H92z" fill="#97a3ae"/>` +
    `<path d="M62 34h14l-6 8 8 7-8 8 5 9H62zM98 34H86l5 9-7 7 8 7-5 9h11z" fill="#7d8994"/>` +
    `<path d="M22 28h6v14h-6z" fill="${COR.tinta}"/><path d="M10 22h30v8H10z" fill="${COR.vermelho}"/>` +
    `<g fill="#fff"><circle cx="50" cy="14" r="4"/><circle cx="112" cy="12" r="5"/><circle cx="76" cy="16" r="3"/><circle cx="8" cy="82" r="4"/><circle cx="150" cy="80" r="4"/></g>`,

  'documento-sumiu': () => fundo('#7a5cc4') +
    `<path d="M0 96h160v24H0z" fill="#5c41a1"/>` +
    `<g transform="rotate(-7 66 62)"><path d="M18 28h92q6 0 6 6v58q0 6-6 6H18q-6 0-6-6V34q0-6 6-6z" fill="#fff"/>` +
    `<path d="M12 40v-6q0-6 6-6h92q6 0 6 6v6z" fill="#00693a"/><path d="M22 50h30v36H22z" fill="#cfe3f5"/>` +
    `<circle cx="37" cy="63" r="8" fill="${COR.pele}"/><path d="M24 86q0-13 13-13t13 13z" fill="${COR.vermelho}"/>` +
    `<path d="M62 54h40M62 66h30M62 78h36" stroke="#97a3ae" stroke-width="5" stroke-linecap="round"/></g>` +
    `<path d="M126 88l18 18" stroke="${COR.tinta}" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="110" cy="70" r="24" fill="#dff1ff" opacity=".85"/><circle cx="110" cy="70" r="24" fill="none" stroke="${COR.amarelo}" stroke-width="8"/>` +
    `<path d="M103 63q1-8 8-8t7 7q0 5-7 8v4M111 82v.5" fill="none" stroke="${COR.tinta}" stroke-width="5" stroke-linecap="round"/>`,

  'sair-agora': () => fundo('#00834a') +
    `<path d="M0 100h160v20H0z" fill="#005c33"/>` +
    `<path d="M88 12h50v90H88z" fill="#e9fff4"/><path d="M88 102L40 120h98V102z" fill="#baf0d3"/>` +
    `<path d="M138 12l16-7v110l-16-13z" fill="#fff"/><circle cx="143" cy="60" r="2.5" fill="${COR.tinta}"/>` +
    `<path d="M88 102V12h50" fill="none" stroke="${COR.tinta}" stroke-width="5"/>` +
    `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M66 78l17 9-3 20M64 78L52 94 32 95" stroke="${COR.vidro}" stroke-width="10"/>` +
    `<path d="M72 52L64 78" stroke="${COR.amarelo}" stroke-width="19"/><path d="M73 51l15 12 13-7M69 51L52 58l-6 13" stroke="${COR.pele2}" stroke-width="7"/></g>` +
    `<circle cx="80" cy="32" r="11" fill="${COR.pele2}"/><path d="M70 32q-2-14 11-13 10 1 10 8-10 0-13 1-1 6-8 4z" fill="${COR.escuro}"/>` +
    `<path d="M30 66h19v18H30z" fill="${COR.vermelho}"/><path d="M35 66v-5h9v5" fill="none" stroke="${COR.tinta}" stroke-width="3"/>` +
    `<path d="M6 44h24M2 58h18M10 72h12" stroke="#7fe0b1" stroke-width="4" stroke-linecap="round"/>`,

  hospital: () => {
    let janelas = '';
    for (const x of [176, 196, 262, 282]) {
      for (const y of [46, 64, 82]) janelas += `<path d="M${x} ${y}h12v11h-12z" fill="${COR.ceu}"/>`;
    }
    return `<path d="M-200 0h720v120h-720z" fill="#1466b8"/>` +
      predios([[-180, 60, 60], [-100, 50, 80], [-30, 50, 54], [30, 44, 76], [340, 50, 60], [400, 60, 84], [470, 50, 60]], 100, '#0f559c') +
      `<path d="M-200 98h720v22h-720z" fill="${COR.tinta}"/>` +
      `<path d="M166 98V36h140v62z" fill="#fff"/><path d="M212 98V16h48v82z" fill="#e8eef4"/>` +
      `<path d="M223 24h26v26h-26z" fill="${COR.vermelho}"/><path d="M230 29v16M242 29v16M230 37h12" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` +
      janelas + `<path d="M224 98V66h24v32z" fill="${COR.vidro}"/><path d="M236 66v32" stroke="#fff" stroke-width="2"/>` +
      `<path d="M208 60h56v7h-56z" fill="${COR.vermelho}"/>` +
      `<g transform="translate(22 42) scale(.56)">${VEICULOS.ambulancia()}</g>`;
  }
};

const fundo = cor => `<path d="M0 0h160v120H0z" fill="${cor}"/>`;

// Tamanho de cada cena. O hospital é largo, os outros são 160 por 120.
function cena(nome, classe = 'cena') {
  if (FOTOS[nome]) return foto(nome, classe);
  const caixa = nome === 'chegada' ? '0 0 390 244' : nome === 'hospital' ? '0 0 320 120' : '0 0 160 120';
  return `<svg class="${classe}" viewBox="${caixa}" preserveAspectRatio="xMidYMid slice" ` +
    `aria-hidden="true">${CENAS[nome] ? CENAS[nome]() : fundo(COR.vermelho)}</svg>`;
}
