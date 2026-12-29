// CasaViva: telas e cadastro. Autor: Klinger M.
//
// Tudo roda no aparelho. O cadastro fica no armazenamento do navegador e
// não sai dele, a não ser que a pessoa mande uma cópia.

const $ = id => document.getElementById(id);
const CHAVE = 'casaviva';
const CHAVE_COPIA = 'casaviva-copia';
const IPHONE = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const ANDROID = /Android/.test(navigator.userAgent);
const INSTALADO = matchMedia('(display-mode: standalone)').matches ||
  navigator.standalone === true;
const VOZ = 'speechSynthesis' in window;
let conviteAndroid = null;

// ---------- dados ----------

let casa = ler();

function ler() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    if (salvo) return conferir(salvo);
  } catch (erro) { /* sem cadastro legível, começa vazio */ }
  return null;
}

function salvar() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(casa));
    return true;
  } catch (erro) {
    avisar('Não consegui salvar. O navegador está sem espaço ou em modo privado.');
    return false;
  }
}

function dataLocal(dias) {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') +
    '-' + String(d.getDate()).padStart(2, '0');
}

function ultimaCopia() {
  try {
    return localStorage.getItem(CHAVE_COPIA) || '';
  } catch (erro) {
    return '';
  }
}

const dataBr = valor => valor.split('-').reverse().join('/');
// ---------- peças de tela ----------

const esc = valor => String(valor ?? '').replace(/[&<>"']/g,
  c => '&#' + c.charCodeAt(0) + ';');

function linha({href, desenho, nome, apoio}) {
  return '<li><a class="linha" href="' + href + '">' +
    (desenho ? icone(desenho) : '') + '<div><strong>' + esc(nome) + '</strong>' +
    (apoio ? '<span class="apoio">' + esc(apoio) + '</span>' : '') + '</div>' +
    icone('seta') + '</a></li>';
}

function tarjaAlergia(alergia) {
  if (!alergia) return '';
  return /^(nenhum|n[ãa]o|sem )/i.test(alergia.trim())
    ? '<p>Alergia: ' + esc(alergia) + '</p>'
    : '<span class="alergia">Alergia: ' + esc(alergia) + '</span>';
}

function acoes(lista, id) {
  return '<div class="acoes"><a href="#editar-' + lista + '-' + id + '">Editar</a>' +
    '<button class="apagar" data-apagar="' + lista + '-' + id + '">Apagar</button></div>';
}

function listaContatos(comAcoes) {
  return '<ul class="lista">' + emOrdem(casa.contatos).map(c =>
    '<li class="linha"><div><strong>' + esc(c.nome) + '</strong>' +
    '<span class="apoio">' + [c.relacao, c.telefone].filter(Boolean).map(esc)
      .join('<br>') + '</span>' + (comAcoes ? acoes('contatos', c.id) : '') +
    '</div>' + (soNumero(c.telefone)
      ? '<a class="ligar" href="tel:' + soNumero(c.telefone) +
        '" aria-label="Ligar para ' + esc(c.nome) + '">' + icone('fone') + '</a>'
      : '') + '</li>').join('') + '</ul>';
}

const NUMEROS = '<div class="numeros">' + [
  ['192', 'SAMU', 'ambulancia'], ['193', 'Bombeiros', 'bombeiros'],
  ['190', 'Polícia', 'policia'], ['199', 'Defesa Civil', 'defesa']
].map(([numero, nome, carro]) => '<a href="tel:' + numero + '"><b>' + numero +
  '</b><span>' + nome + '</span>' + veiculo(carro) + '</a>').join('') + '</div>';

function fichaHtml(pessoa, contatos, desenho) {
  const fones = emOrdem(contatos).slice(0, 2).map(c =>
    '<a href="tel:' + soNumero(c.telefone) + '">Ligar para ' + esc(c.nome) +
    (c.relacao ? ' (' + esc(c.relacao) + ')' : '') + '<b>' + esc(c.telefone) +
    '</b></a>').join('');
  return '<article class="ficha"><header>Cartão de emergência</header>' +
    '<div class="corpo"><h2>' + esc(pessoa.nome) + '</h2>' + tarjaAlergia(pessoa.alergia) +
    (pessoa['remédio'] ? '<p>Remédio: ' + esc(pessoa['remédio']) + '</p>' : '') +
    (pessoa.observacao ? '<p>' + esc(pessoa.observacao) + '</p>' : '') +
    (fones ? '<div class="fones">' + fones + '</div>' : '') + '</div>' +
    (desenho ? '<div class="qr">' + desenho + '</div>' : '') +
    '<footer>192 SAMU, 193 Bombeiros, 190 Polícia</footer></article>';
}

const voltar = (destino, nome) =>
  '<a class="voltar nao-imprime" href="#' + destino + '">Voltar para ' + nome + '</a>';

function avisar(texto) {
  $('recado').textContent = texto;
  $('recado').hidden = false;
  clearTimeout(avisar.relogio);
  avisar.relogio = setTimeout(() => { $('recado').hidden = true; }, 4500);
}

function perguntar(texto, botao, acao) {
  const caixa = $('pergunta');
  caixa.querySelector('p').textContent = texto;
  $('sim').textContent = botao;
  $('sim').onclick = () => { caixa.close(); acao(); };
  $('nao').onclick = () => caixa.close();
  caixa.showModal();
}

// ---------- telas ----------

const TELAS = {
  inicio() {
    const limite = dataLocal(30);
    const hoje = dataLocal(0);
    const vencendo = casa.itens.filter(i => i.vence_em && i.vence_em <= limite)
      .sort((a, b) => a.vence_em.localeCompare(b.vence_em));
    const desligar = [['Água', 'desligar_agua'], ['Luz', 'desligar_luz'],
      ['Gás', 'desligar_gas'], ['Chave reserva', 'chave_reserva']]
      .filter(([, campo]) => casa.casa[campo]);
    return {
      titulo: 'Início', menu: 'inicio',
      topo: '<header class="topo' + (FOTOS.chegada ? ' com-foto' : '') +
        '"><div><p class="nome">CasaViva</p>' +
        '<h1>Aconteceu alguma coisa?</h1></div>' + cena('chegada', 'panorama') +
        '<div class="base"><a class="socorro" href="#panico">' + icone('alerta') +
        '<span>Pânico</span>' + icone('seta') + '</a></div></header>',
      corpo: (INSTALADO ? '' : '<a class="faixa" href="#instalar"><span>' +
        'Deixe o CasaViva na tela do seu aparelho</span>' + icone('seta') + '</a>') +
        NUMEROS +
        (casa.contatos.length ? '<h2>Ligar para a família</h2>' + listaContatos() : '') +
        (vencendo.length ? '<h2>Vencido ou vencendo</h2><ul class="lista">' +
          vencendo.map(i => linha({href: '#itens', nome: i.nome,
            apoio: (i.vence_em < hoje ? 'Venceu em ' : 'Vence em ') +
              dataBr(i.vence_em) + '. Fica em: ' + i.onde_fica})).join('') + '</ul>' : '') +
        (desligar.length ? '<h2>Onde desligar</h2><div class="lista registro">' +
          '<dl class="dados">' + desligar.map(([nome, campo]) => '<div><dt>' + nome +
            '</dt><dd>' + esc(casa.casa[campo]) + '</dd></div>').join('') + '</dl></div>' : '') +
        '<h2>Quem mora aqui</h2>' + (casa.pessoas.length
          ? '<ul class="lista">' + casa.pessoas.map(p => linha({href: '#cartao-' + p.id,
            nome: p.nome, apoio: p.alergia ? 'Alergia: ' + p.alergia
              : 'Cartão de emergência'})).join('') + '</ul>'
          : '<a class="botao" href="#novo-pessoas">Cadastrar a primeira pessoa</a>') +
        (temExemplo(casa, EXEMPLO) ? '<h2>Família de exemplo</h2><p>Ainda há dados inventados ' +
          'aqui. Ao apagar, o que você cadastrou continua.</p>' +
          '<button class="apagar" id="apagar-exemplo">Apagar a família inventada</button>' : '')
    };
  },

  boasvindas() {
    return {
      titulo: 'Bem-vindo', classe: 'sem-menu',
      topo: '<header class="topo' + (FOTOS.chegada ? ' com-foto' : '') +
        '"><div><p class="nome">CasaViva</p>' +
        '<h1>A sua casa pronta para uma emergência</h1>' +
        '<p>O que fazer, para quem ligar e onde fica cada coisa. ' +
        'Funciona sem internet e nada sai do aparelho.</p></div>' +
        cena('chegada', 'panorama') + '</header>',
      corpo: '<div class="empilha">' +
        (INSTALADO ? '' : '<a class="botao" href="#instalar">Colocar na tela do aparelho</a>') +
        '<button class="botao' + (INSTALADO ? '' : ' claro') +
        '" id="comecar">Cadastrar a minha casa</button>' +
        '<button class="botao claro" id="exemplo">Ver com uma família inventada</button>' +
        '</div><p>É emergência agora? <a href="#panico">Abrir o Pânico</a></p>'
    };
  },

  panico() {
    return {
      titulo: 'Pânico', menu: 'panico',
      corpo: '<h1>O que está acontecendo?</h1><p class="apoio">Toque na situação. ' +
        'Vem um passo de cada vez.</p><div class="situacoes">' +
        PLANOS.map((plano, i) => '<a href="#plano-' + (i + 1) + '">' +
          cena(plano.cenario) + '<strong>' + esc(plano.titulo) + '</strong></a>')
          .join('') + '</div><h2>Ligar agora</h2>' + NUMEROS +
        '<p class="apoio" style="margin-top:24px">Orientação geral. Vale sempre o que o ' +
        'atendente do 190, 192 ou 193 disser. <a href="#fontes">De onde vêm estes ' +
        'passos</a></p>'
    };
  },

  plano(numero) {
    const plano = PLANOS[numero - 1];
    if (!plano) return TELAS.panico();
    return {
      titulo: plano.titulo, classe: 'plano',
      corpo: '<div class="cabeca"><h1>' + esc(plano.titulo) + '</h1>' +
        '<a href="#panico" aria-label="Fechar">' + icone('fechar') + '</a></div>' +
        '<div class="marcas" id="marcas" aria-hidden="true">' +
        '<i></i>'.repeat(plano.passos.length) + '</div>' +
        cena(plano.cenario, 'cena faixa-cena') +
        '<p class="contagem" id="contagem"></p>' +
        '<div class="passo" id="passo" aria-live="polite"></div>' +
        '<div><button class="ouvir" id="ouvir">' + icone('som') +
        'Ouvir este passo</button></div><div class="dupla">' +
        '<button class="botao claro" id="anterior"></button>' +
        '<button class="botao" id="proximo"></button></div>' +
        '<div class="discar"><a href="tel:192"><b>192</b>SAMU</a>' +
        '<a href="tel:193"><b>193</b>Bombeiros</a>' +
        '<a href="tel:190"><b>190</b>Polícia</a></div>',
      depois: () => ligarPlano(plano)
    };
  },

  lista(nome) {
    const lista = LISTAS[nome];
    const registros = casa[nome];
    let corpo = (nome === 'itens' ? voltar('mais', 'Mais') : '') +
      '<h1>' + lista.titulo + '</h1>';
    if (nome === 'itens' && registros.length) {
      corpo += '<label>Procurar<input id="busca" type="search"></label>';
    }
    if (!registros.length) {
      corpo += '<p class="apoio">Nada cadastrado ainda.</p>';
    } else if (nome === 'contatos') {
      corpo += listaContatos(true);
    } else {
      corpo += '<ul class="lista">' + registros.map(r => '<li class="registro"><h3>' +
        esc(r.nome) + (r.tipo ? ' <small>' + esc(r.tipo) + '</small>' : '') + '</h3>' +
        tarjaAlergia(r.alergia) + '<dl class="dados">' + lista.campos
          .filter(([campo]) => !['nome', 'tipo', 'alergia'].includes(campo) && r[campo])
          .map(([campo, rotulo]) => '<div><dt>' + rotulo + '</dt><dd>' +
            esc(campo === 'vence_em' ? dataBr(r[campo]) : r[campo]) + '</dd></div>')
          .join('') + '</dl>' + (nome === 'pessoas' ? '<p><a href="#cartao-' + r.id +
          '">Abrir cartão de emergência</a></p>' : '') + acoes(nome, r.id) +
        '</li>').join('') + '</ul>';
    }
    corpo += '<div class="empilha"><a class="botao" href="#novo-' + nome + '">' +
      lista.novo + '</a></div>';
    return {titulo: lista.titulo, menu: lista.menu, corpo, depois() {
      if ($('busca')) $('busca').oninput = () => {
        const termo = $('busca').value.toLowerCase();
        document.querySelectorAll('.registro').forEach(r => {
          r.hidden = !r.textContent.toLowerCase().includes(termo);
        });
      };
    }};
  },

  formulario(nome, id) {
    const lista = LISTAS[nome];
    const registro = casa[nome].find(r => r.id === id) || {};
    const aviso = !INSTALADO && IPHONE
      ? '<p class="aviso">Coloque o CasaViva na tela do iPhone antes de cadastrar. ' +
        'O que você escrever aqui no Safari não aparece no aplicativo. ' +
        '<a href="#instalar" style="color:inherit">Ver como</a></p>' : '';
    return {
      titulo: id ? 'Editar' : lista.novo, menu: lista.menu,
      corpo: voltar(nome, lista.titulo) + '<h1>' + (id ? 'Editar' : lista.novo) +
        '</h1>' + aviso + '<form id="formulario">' +
        lista.campos.map(([campo, rotulo, ajuda]) =>
          entrada(campo, rotulo, ajuda, registro[campo])).join('') +
        '<button class="botao">Salvar</button></form>',
      depois: () => aoEnviar(valores => {
        if (registro.id) {
          Object.assign(registro, valores);
          delete registro.exemplo;
        }
        else {
          casa[nome].push({id: Math.max(0, ...casa[nome].map(r => r.id)) + 1, ...valores});
        }
        if (salvar()) location.hash = nome;
      })
    };
  },

  casa() {
    return {
      titulo: 'A casa', menu: 'mais',
      corpo: voltar('mais', 'Mais') + '<h1>A casa</h1><form id="formulario">' +
        Object.entries(CASA).map(([campo, rotulo]) =>
          entrada(campo, rotulo, '', casa.casa[campo])).join('') +
        '<button class="botao">Salvar</button></form>',
      depois: () => aoEnviar(valores => {
        casa.casa = valores;
        if (salvar()) { avisar('Salvo.'); location.hash = 'inicio'; }
      })
    };
  },

  mais() {
    const opcoes = [
      {href: '#casa', desenho: 'casa', nome: 'A casa', apoio: 'Água, luz, gás, chave e vizinho'},
      {href: '#itens', desenho: 'onde', nome: 'Onde fica', apoio: 'Documentos, remédios e garantias'},
      {href: '#copia', desenho: 'copia', nome: 'Cópia e outro celular', apoio: 'Guardar, trazer de volta e passar para a família'},
      {href: '#perdi', desenho: 'fone', nome: 'Perdi ou troquei de celular', apoio: 'O que fazer com os dados da casa'},
      {href: '#apagar', desenho: 'fechar', nome: 'Apagar todos os dados', apoio: 'Para vender, dar ou devolver o aparelho'},
      {href: '#feito', desenho: 'documento-sumiu', nome: 'Como foi feito', apoio: 'Um sistema programado pelo celular'}
    ];
    if (!INSTALADO) {
      opcoes.unshift({href: '#instalar', desenho: 'inicio', nome: 'Colocar na tela do aparelho',
        apoio: 'Abre com um toque, sem internet'});
    }
    return {titulo: 'Mais', menu: 'mais',
      corpo: '<h1>Mais</h1><ul class="lista">' + opcoes.map(linha).join('') + '</ul>'};
  },

  cartao(id) {
    const pessoa = casa.pessoas.find(p => p.id === id);
    if (!pessoa) return TELAS.lista('pessoas');
    const texto = textoCartao(pessoa, casa.contatos);
    const desenho = QR.svg(texto);
    const sensivel = dadoSensivel([pessoa.alergia, pessoa['remédio'],
      pessoa.observacao].join(' '));
    return {
      titulo: 'Cartão de ' + pessoa.nome, menu: 'pessoas',
      corpo: fichaHtml(pessoa, casa.contatos, desenho) + '<div class="nao-imprime">' +
        (casa.contatos.length ? '' : '<p class="aviso">Este cartão está sem telefone. ' +
          '<a href="#novo-contatos" style="color:inherit">Cadastrar quem ligar</a></p>') +
        (desenho ? '' :
          '<p class="aviso">O texto ficou grande demais para o QR. Encurte a observação.</p>') +
        '<div class="empilha"><button class="botao" id="imagem">Salvar como imagem</button>' +
        '<button class="botao claro" id="imprimir">Imprimir</button></div>' +
        '<p>Deixe um cartão na mochila, um na carteira e um na geladeira. ' +
        'O papel funciona até com o celular descarregado.</p>' +
        '<div class="aviso">' + (sensivel ? '<strong>Confira antes de imprimir.</strong> ' +
          'O cartão tem “' + esc(sensivel) + '”. Qualquer pessoa que achar vai ler. ' +
          '<a href="#editar-pessoas-' + pessoa.id + '" style="color:inherit">Corrigir</a>'
          : 'Quem achar o cartão lê tudo. Não escreva escola, endereço nem senha.') +
        '</div><h2>Etiqueta NFC</h2>' +
        '<p>É opcional. Quem encostar o celular na etiqueta abre este cartão, com o botão ' +
        'de ligar. Precisa de internet no celular de quem encostar, por isso deixe o ' +
        'cartão de papel junto.</p><div class="aviso"><strong>A etiqueta não tem senha.' +
        '</strong> Qualquer celular que encostar lê o que estiver nela. Grave só o que ' +
        'ajuda quem for socorrer.</div><h3>O que vai na etiqueta</h3>' +
        '<ul class="marcar"><li>Nome e até dois telefones</li>' +
        [['alergia', 'Alergia'], ['remédio', 'Remédio'], ['observacao', 'Observação']]
          .filter(([campo]) => pessoa[campo]).map(([campo, nome]) => '<li><label>' +
            '<input type="checkbox" data-parte="' + campo + '"' +
            (campo === 'observacao' || dadoSensivel(pessoa[campo]) ? '' : ' checked') +
            '><span>' + nome + ': ' + esc(pessoa[campo]) + '</span></label></li>').join('') +
        '</ul><p id="etiqueta"></p>' + ('NDEFReader' in window
          ? '<button class="botao claro" id="gravar">Gravar etiqueta</button>'
          : '<p>Copie o link e grave com um aplicativo gratuito, como o NFC Tools: ' +
            'escolha gravar, adicionar registro, URL.</p>' +
            '<button class="botao claro" id="copiar">Copiar link da etiqueta</button>') +
        '<p style="margin-top:14px"><a id="ver-etiqueta" href="#">Ver o que a pessoa vai ' +
        'enxergar</a></p><p class="apoio">Perdeu a etiqueta? Não dá para apagar de longe. ' +
        'Se mudou telefone ou remédio, grave de novo.</p></div>',
      depois: () => ligarCartao(pessoa, texto)
    };
  },

  // O que aparece para quem encosta o celular na etiqueta.
  ficha({pessoa, contatos}) {
    return {
      titulo: 'Emergência, ' + pessoa.nome, classe: 'visita',
      corpo: fichaHtml(pessoa, contatos, '') +
        '<p>Você encontrou esta pessoa ou as coisas dela. Toque no telefone para avisar ' +
        'a família.</p>' + NUMEROS +
        (casa ? '<p style="margin-top:20px"><a href="#inicio">Voltar para o CasaViva</a></p>' : '')
    };
  },

  copia() {
    const ultima = ultimaCopia();
    return {
      titulo: 'Cópia e outro celular', menu: 'mais',
      corpo: voltar('mais', 'Mais') + '<h1>Cópia e outro celular</h1>' +
        '<p>Se o celular sumir ou quebrar, só a cópia traz o cadastro de volta. ' +
        (ultima ? 'A última foi em ' + dataBr(ultima) + '.'
          : '<strong>Você ainda não fez nenhuma.</strong>') + '</p>' +
        '<h2>Fazer uma cópia</h2><form id="proteger">' +
        '<label>Senha da cópia<small>Pelo menos 8 letras ou números</small>' +
        '<input id="senha" type="password" minlength="8" required autocomplete="new-password"></label>' +
        '<label>Repita a senha<input id="senha2" type="password" required autocomplete="new-password"></label>' +
        '<label class="marca-senha"><input id="mostrar-senha" type="checkbox"><span>Mostrar a senha</span></label>' +
        '<button class="botao" id="preparar">Preparar cópia com senha</button></form>' +
        '<div id="pronta" hidden><p><strong>Cópia pronta.</strong> Guarde fora deste ' +
        'celular ou mande para quem mora com você.</p>' +
        '<button class="botao" id="entregar">Guardar ou mandar o arquivo</button></div>' +
        '<p class="aviso">Anote a senha. Sem ela ninguém abre a cópia, nem quem fez o ' +
        'aplicativo. Não mande a senha junto com o arquivo.</p>' +
        '<button class="apagar" id="sem-senha">Fazer cópia sem senha</button>' +
        '<h2>Trazer de volta</h2><p>No outro celular, instale o CasaViva, abra esta tela ' +
        'e escolha o arquivo.</p><input id="arquivo" type="file" hidden>' +
        '<button class="botao claro" id="importar">Escolher arquivo</button>' +
        '<form id="abrir" hidden><label style="margin-top:18px">Senha desta cópia' +
        '<input id="senha-abrir" type="password" required autocomplete="off"></label>' +
        '<button class="botao" id="abrir-copia">Abrir cópia</button></form>' +
        '<p style="margin-top:28px"><a href="#perdi">Perdi ou troquei de celular</a></p>',
      depois: ligarCopia
    };
  },

  perdi() {
    return {
      titulo: 'Perdi ou troquei de celular', menu: 'mais',
      corpo: voltar('mais', 'Mais') + '<h1>Perdi ou troquei de celular</h1>' +
        '<h2>Perdi ou fui roubado</h2><ol class="passos">' +
        '<li>Bloqueie o aparelho pela internet. iPhone: <strong>icloud.com/find</strong>. ' +
        'Android: <strong>google.com/android/find</strong>.</li>' +
        '<li>Se não vai recuperar, use a opção de apagar o aparelho nesses mesmos sites.</li>' +
        '<li>O CasaViva não tem senha própria. Se o celular estava sem bloqueio, quem pegou ' +
        'pode ler endereço e onde fica a chave.</li>' +
        '<li>Nesse caso, mude a chave reserva de lugar e avise o vizinho e a família.</li>' +
        '<li>No celular novo, instale o CasaViva e traga a cópia de volta.</li></ol>' +
        '<h2>Vou trocar de celular</h2><ol class="passos">' +
        '<li>No antigo, faça uma <a href="#copia">cópia com senha</a>.</li>' +
        '<li>No novo, instale o CasaViva e escolha o arquivo.</li>' +
        '<li>Confira pessoas e telefones no novo.</li>' +
        '<li>Só então, no antigo, use <a href="#apagar">Apagar todos os dados</a>.</li></ol>' +
        '<h2>Não tenho cópia</h2><p>Sem cópia não há como recuperar. O cadastro só existia ' +
        'naquele aparelho. Comece de novo e faça a cópia no mesmo dia. O cartão de papel ' +
        'ajuda a lembrar alergias, remédios e telefones.</p>'
    };
  },

  apagar() {
    return {
      titulo: 'Apagar todos os dados', menu: 'mais',
      corpo: voltar('mais', 'Mais') + '<h1>Apagar todos os dados</h1>' +
        '<p>Apaga deste aparelho: ' + casa.pessoas.length + ' pessoas, ' +
        casa.contatos.length + ' contatos, ' + casa.itens.length + ' itens e os dados da ' +
        'casa. <strong>Não dá para desfazer.</strong></p>' +
        (ultimaCopia() ? '' : '<p class="aviso">Você ainda não fez cópia. ' +
          '<a href="#copia" style="color:inherit">Fazer agora</a></p>') +
        '<p>Isto não apaga cópias já guardadas, cartões impressos nem etiquetas NFC.</p>' +
        '<form id="formulario"><label>Para confirmar, escreva APAGAR' +
        '<input name="confirma" required autocomplete="off" autocapitalize="characters"></label>' +
        '<button class="botao perigo">Apagar tudo</button></form>',
      depois: () => aoEnviar(({confirma}) => {
        if (confirma.toUpperCase() !== 'APAGAR') {
          avisar('Escreva APAGAR para confirmar. Nada foi apagado.');
          return;
        }
        perguntar('Última confirmação: apagar todo o cadastro deste aparelho?', 'Apagar', () => {
          try {
            localStorage.removeItem(CHAVE);
            localStorage.removeItem(CHAVE_COPIA);
          } catch (erro) {
            avisar('Não consegui apagar.');
            return;
          }
          casa = null;
          location.hash = 'inicio';
          avisar('Todos os dados foram apagados deste aparelho.');
        });
      })
    };
  },

  fontes() {
    return {
      titulo: 'De onde vêm os passos', menu: 'panico',
      corpo: voltar('panico', 'o Pânico') + '<h1>De onde vêm os passos</h1>' +
        '<p>Textos revisados em ' + REVISADO + ', com base em orientação pública. São ' +
        'orientação geral, não curso de primeiros socorros. <strong>Ainda não foram ' +
        'conferidos por bombeiro nem por profissional de saúde.</strong></p>' +
        PLANOS.map(plano => '<h3>' + esc(plano.titulo) + '</h3>' + (plano.fontes.length
          ? plano.fontes.map(f => '<p><a href="' + esc(FONTES[f][1]) + '">' +
            esc(FONTES[f][0]) + '</a></p>').join('')
          : '<p class="apoio">Organização da casa, sem fonte técnica.</p>')).join('')
    };
  },

  instalar() {
    const figura = nome => '<img class="figura" src="imagens/' + nome + '.png" alt="">';
    const iphone = '<h2>No iPhone</h2>' + figura('iphone-1') +
      '<p>Abra esta página no <strong>Safari</strong> e toque no botão de compartilhar, ' +
      'o quadrado com uma seta para cima. Se não achar, toque antes nos três pontos.</p>' +
      figura('iphone-2') + '<p>Desça a lista e toque em <strong>Adicionar à Tela de ' +
      'Início</strong>. Deixe ligado <strong>Abrir como app web</strong>, se aparecer, ' +
      'e toque em <strong>Adicionar</strong>.</p>';
    const android = '<h2>No Android</h2>' + (conviteAndroid
      ? '<button class="botao" id="convite">Instalar agora</button>' : figura('android-1') +
      '<p>Abra esta página no <strong>Chrome</strong>, toque nos três pontos e em ' +
      '<strong>Adicionar à tela inicial</strong> ou <strong>Instalar app</strong>.</p>');
    return {
      titulo: 'Instalar', menu: 'mais',
      corpo: voltar('inicio', 'o início') + '<h1>Coloque na tela do aparelho</h1>' +
        '<p>Depois disso o CasaViva abre com um toque, como qualquer aplicativo, ' +
        'mesmo sem internet.</p>' + (ANDROID ? android + iphone : iphone + android) +
        figura('icone') + '<p>Pronto. Abra pelo ícone vermelho e cadastre a sua casa ' +
        'por lá.</p>',
      depois() {
        if ($('convite')) $('convite').onclick = async () => {
          conviteAndroid.prompt();
          await conviteAndroid.userChoice;
          conviteAndroid = null;
        };
      }
    };
  },

  feito() {
    const etapas = [
      ['a-Shell', 'Terminal do iPhone. Mostra o sistema rodando no próprio aparelho enquanto se programa e envia o código ao GitHub.'],
      ['Koder', 'Editor de código. É onde se abrem e se mudam os arquivos do sistema.'],
      ['GitHub', 'Guarda o código e publica o sistema de graça, num endereço que abre em qualquer aparelho.'],
      ['Safari', 'Testa o sistema e coloca o ícone na tela do iPhone.'],
      ['Termux', 'Faz no Android o papel do a-Shell.']
    ];
    return {
      titulo: 'Como foi feito', menu: 'mais',
      corpo: voltar('mais', 'Mais') + '<h1>Um sistema programado pelo celular</h1>' +
        '<p>Dá para criar, testar e publicar um sistema como este sem computador. ' +
        'Estes aplicativos bastam, e todos são gratuitos.</p><ul class="lista">' +
        etapas.map(([nome, papel]) => '<li class="linha"><div><strong>' + nome +
          '</strong><span class="apoio">' + papel + '</span></div></li>').join('') +
        '</ul><p style="margin-top:20px">Quem usa o CasaViva não precisa de nenhum ' +
        'deles. São só para quem programa.</p><p><a href="https://github.com/' +
        'klingermachado/casaviva">Ver o código e o passo a passo no GitHub</a></p>' +
        '<p class="apoio">Imagens ilustrativas, com pessoas fictícias.<br>CasaViva, de Klinger M.</p>'
    };
  }
};

// ---------- comportamento ----------

function entrada(campo, rotulo, ajuda, valor) {
  const nome = rotulo + (ajuda ? '<small>' + ajuda + '</small>' : '');
  if (campo === 'tipo') {
    return '<label>' + nome + '<select name="tipo">' + ['criança', 'adulto', 'idoso']
      .map(t => '<option' + (t === valor ? ' selected' : '') + '>' + t + '</option>')
      .join('') + '</select></label>';
  }
  const tipo = {vence_em: 'date', telefone: 'tel', prioridade: 'number'}[campo] || 'text';
  return '<label>' + nome + '<input type="' + tipo + '" name="' + campo + '" value="' +
    esc(valor) + '"' + (['nome', 'telefone'].includes(campo) ? ' required' : '') +
    (tipo === 'number' ? ' min="1"' : '') + '></label>';
}

function aoEnviar(acao) {
  $('formulario').onsubmit = evento => {
    evento.preventDefault();
    const valores = {};
    new FormData(evento.target).forEach((valor, campo) => {
      valores[campo] = valor.trim();
    });
    acao(valores);
  };
}

function ligarPlano(plano) {
  let atual = 0;
  const falar = () => {
    if (!VOZ) return;
    speechSynthesis.cancel();
    const fala = new SpeechSynthesisUtterance(plano.passos[atual]);
    fala.lang = 'pt-BR';
    fala.rate = 0.95;
    speechSynthesis.speak(fala);
  };
  const mostrar = () => {
    const total = plano.passos.length;
    $('contagem').textContent = 'Passo ' + (atual + 1) + ' de ' + total;
    $('passo').textContent = plano.passos[atual];
    $('anterior').textContent = atual ? 'Voltar' : 'Sair';
    $('proximo').textContent = atual < total - 1 ? 'Próximo' : 'Terminar';
    [...$('marcas').children].forEach((marca, i) => {
      marca.className = i <= atual ? 'feito' : '';
    });
    falar();
  };
  const ir = quanto => {
    if (!plano.passos[atual + quanto]) {
      location.hash = 'panico';
      return;
    }
    atual += quanto;
    mostrar();
  };
  $('ouvir').hidden = !VOZ;
  $('ouvir').onclick = falar;
  $('anterior').onclick = () => ir(-1);
  $('proximo').onclick = () => ir(1);
  mostrar();
}

async function entregar(arquivo) {
  const pacote = {files: [arquivo]};
  if (navigator.canShare && navigator.canShare(pacote)) {
    try {
      await navigator.share(pacote);
      return true;
    } catch (erro) {
      if (erro.name === 'AbortError') return false;
    }
  }
  const elo = document.createElement('a');
  elo.href = URL.createObjectURL(arquivo);
  elo.download = arquivo.name;
  elo.click();
  setTimeout(() => URL.revokeObjectURL(elo.href), 60000);
  return true;
}

function desenharCartao(pessoa, texto) {
  const contatos = emOrdem(casa.contatos).slice(0, 2);
  const tela = document.createElement('canvas');
  const largura = tela.width = 1080;
  const c = tela.getContext('2d');
  const fonte = (peso, tamanho) => peso + ' ' + tamanho + 'px Barlow, sans-serif';
  const quebrar = (frase, letra) => {
    c.font = letra;
    const linhas = [''];
    for (const palavra of frase.split(/\s+/)) {
      const junto = (linhas[linhas.length - 1] + ' ' + palavra).trim();
      if (c.measureText(junto).width > largura - 160 && linhas[linhas.length - 1]) {
        linhas.push(palavra);
      } else linhas[linhas.length - 1] = junto;
    }
    return linhas;
  };
  const blocos = [];
  const por = (frase, peso, tamanho, folga) => quebrar(frase, fonte(peso, tamanho))
    .forEach((l, i) => blocos.push([l, fonte(peso, tamanho), tamanho * 1.18 + (i ? 0 : folga)]));
  por(pessoa.nome, 700, 92, 30);
  if (pessoa.alergia) por('Alergia: ' + pessoa.alergia, 700, 56, 24);
  if (pessoa['remédio']) por('Remédio: ' + pessoa['remédio'], 500, 48, 16);
  if (pessoa.observacao) por(pessoa.observacao, 500, 48, 16);
  for (const contato of contatos) {
    por('Ligar para ' + contato.nome + (contato.relacao ? ' (' + contato.relacao + ')' : ''),
      500, 46, 36);
    por(contato.telefone, 700, 78, 0);
  }
  const matriz = QR.matriz(texto);
  const ladoQr = matriz ? 640 : 0;
  const altura = blocos.reduce((soma, b) => soma + b[2], 0);
  tela.height = Math.ceil(150 + altura + 50 + ladoQr + 130);
  c.fillStyle = '#fff';
  c.fillRect(0, 0, largura, tela.height);
  c.fillStyle = '#b8101f';
  c.fillRect(0, 0, largura, 130);
  c.fillStyle = '#fff';
  c.font = fonte(700, 56);
  c.fillText('Cartão de emergência', 80, 85);
  c.fillStyle = '#16191d';
  let y = 150;
  for (const [frase, letra, alto] of blocos) {
    y += alto;
    c.font = letra;
    c.fillText(frase, 80, y);
  }
  if (matriz) {
    const ponto = Math.floor(ladoQr / (matriz.length + 8));
    const x0 = Math.round((largura - ponto * matriz.length) / 2);
    const y0 = Math.round(y + 50 + 4 * ponto);
    matriz.forEach((l, j) => l.forEach((valor, i) => {
      if (valor) c.fillRect(x0 + i * ponto, y0 + j * ponto, ponto, ponto);
    }));
  }
  c.font = fonte(700, 46);
  c.textAlign = 'center';
  c.fillText('192 SAMU, 193 Bombeiros, 190 Polícia', largura / 2, tela.height - 50);
  c.lineWidth = 12;
  c.strokeStyle = '#b8101f';
  c.strokeRect(6, 6, largura - 12, tela.height - 12);
  return tela;
}

function ligarCartao(pessoa, texto) {
  let link = '';
  const partes = [...document.querySelectorAll('[data-parte]')];
  const montar = () => {
    const recorte = {nome: pessoa.nome};
    partes.forEach(p => { if (p.checked) recorte[p.dataset.parte] = pessoa[p.dataset.parte]; });
    link = linkEtiqueta(location.href, recorte, casa.contatos);
    const etiqueta = etiquetaQueServe(link);
    $('etiqueta').innerHTML = etiqueta ? 'Compre a etiqueta <strong>' + etiqueta + '</strong>.'
      : 'Ficou grande demais para a etiqueta. Desmarque alguma coisa.';
    $('ver-etiqueta').href = link;
    ($('gravar') || $('copiar')).disabled = !etiqueta;
  };
  partes.forEach(p => { p.onchange = montar; });
  montar();
  const confirmar = acao => perguntar('Qualquer pessoa que encostar o celular vai ler: ' +
    ['nome', 'telefones', ...partes.filter(p => p.checked).map(p =>
      ({alergia: 'alergia', observacao: 'observação'})[p.dataset.parte] || p.dataset.parte)]
      .join(', ') + '. Continuar?', 'Continuar', acao);
  let imagem = null;
  // Pronta antes do toque, porque o iPhone só compartilha logo após o toque.
  document.fonts.ready.then(() => Promise.all([500, 700].map(peso =>
    document.fonts.load(peso + ' 40px Barlow')))).catch(() => {}).then(() =>
    desenharCartao(pessoa, texto).toBlob(blob => { imagem = blob; }, 'image/png'));
  $('imagem').onclick = () => {
    if (!imagem) return avisar('Só um instante e toque de novo.');
    entregar(new File([imagem], 'cartao-de-emergencia.png', {type: 'image/png'}));
  };
  $('imprimir').onclick = () => window.print();
  if ($('copiar')) $('copiar').onclick = () => confirmar(() => {
    navigator.clipboard.writeText(link).then(() => avisar('Link copiado. Cole no aplicativo gravador.'),
      () => avisar('Não consegui copiar.'));
  });
  if ($('gravar')) $('gravar').onclick = () => confirmar(async () => {
    try {
      avisar('Encoste a etiqueta nas costas do celular.');
      await new NDEFReader().write({records: [{recordType: 'url', data: link}]});
      avisar('Etiqueta gravada. Teste antes de colar.');
    } catch (erro) {
      avisar('Não gravou. Ligue o NFC do celular e use uma etiqueta regravável.');
    }
  });
}

function ligarCopia() {
  const criptografa = Boolean(window.crypto && crypto.subtle);
  let arquivo = null;
  const guardar = async () => {
    if (await entregar(arquivo)) {
      try {
        localStorage.setItem(CHAVE_COPIA, dataLocal(0));
      } catch (erro) { /* só perde a data */ }
    }
  };
  const criar = conteudo => new File([JSON.stringify(conteudo)],
    'casaviva-copia.txt', {type: 'text/plain'});

  $('mostrar-senha').onchange = evento => ['senha', 'senha2'].forEach(id => {
    $(id).type = evento.target.checked ? 'text' : 'password';
  });
  $('proteger').onsubmit = async evento => {
    evento.preventDefault();
    if (!criptografa) return avisar('Este navegador não consegue proteger a cópia.');
    if ($('senha').value !== $('senha2').value) {
      return avisar('As duas senhas estão diferentes.');
    }
    $('preparar').disabled = true;
    $('preparar').textContent = 'Preparando...';
    arquivo = criar(await COFRE.fechar(casa, $('senha').value));
    if (!$('proteger')) return;
    // O envio fica num segundo toque: o iPhone só aceita logo após tocar.
    $('proteger').hidden = true;
    $('pronta').hidden = false;
    $('entregar').focus();
  };
  $('entregar').onclick = guardar;
  $('sem-senha').onclick = () => perguntar('Sem senha, quem receber o arquivo lê telefones, ' +
    'remédios, endereço e onde fica a chave. Fazer assim mesmo?', 'Fazer sem senha', () => {
    arquivo = criar(casa);
    guardar();
  });

  let fechada = null;
  const receber = documento => {
    let novo;
    try {
      novo = conferir(documento);
    } catch (erro) {
      return avisar('Este arquivo não é uma cópia do CasaViva. Nada mudou.');
    }
    perguntar('A cópia tem ' + novo.pessoas.length + ' pessoas e ' + novo.contatos.length +
      ' contatos. Trocar o cadastro deste aparelho por ela?', 'Trocar', () => {
      casa = novo;
      if (salvar()) { avisar('Cópia restaurada.'); location.hash = 'inicio'; }
    });
  };
  $('importar').onclick = () => $('arquivo').click();
  $('arquivo').onchange = async evento => {
    const escolhido = evento.target.files[0];
    evento.target.value = '';
    if (!escolhido) return;
    let documento;
    try {
      documento = JSON.parse(await escolhido.text());
    } catch (erro) {
      return avisar('Este arquivo não é uma cópia do CasaViva. Nada mudou.');
    }
    if (!COFRE.protegida(documento)) return receber(documento);
    fechada = documento;
    $('abrir').hidden = false;
    $('senha-abrir').value = '';
    $('senha-abrir').focus();
  };
  $('abrir').onsubmit = async evento => {
    evento.preventDefault();
    $('abrir-copia').disabled = true;
    try {
      receber(await COFRE.abrir(fechada, $('senha-abrir').value));
    } catch (erro) {
      avisar('Senha errada ou arquivo estragado. Nada mudou.');
    }
    if ($('abrir-copia')) $('abrir-copia').disabled = false;
  };
}

function mostrar() {
  if (VOZ) speechSynthesis.cancel();
  const [nome, a, b] = location.hash.slice(1).split('-');
  const etiqueta = lerEtiqueta(location.hash);
  let tela;
  if (etiqueta) tela = TELAS.ficha(etiqueta);
  else if (!casa && !['panico', 'plano', 'instalar', 'feito', 'fontes', 'perdi'].includes(nome)) tela = TELAS.boasvindas();
  else if (nome in LISTAS) tela = TELAS.lista(nome);
  else if (nome === 'novo' && a in LISTAS) tela = TELAS.formulario(a);
  else if (nome === 'editar' && a in LISTAS) tela = TELAS.formulario(a, Number(b));
  else if (nome === 'plano' || nome === 'cartao') tela = TELAS[nome](Number(a));
  else if (['panico', 'casa', 'mais', 'copia', 'instalar', 'feito', 'fontes', 'perdi',
    'apagar'].includes(nome)) tela = TELAS[nome]();
  else tela = TELAS.inicio();
  document.title = tela.titulo + ' - CasaViva';
  document.body.className = tela.classe || '';
  $('topo').innerHTML = tela.topo || '';
  $('tela').innerHTML = tela.corpo;
  $('cor').content = tela.classe === 'plano' || (tela.topo && !FOTOS.chegada) ? '#b8101f'
    : tela.topo ? '#16191d'
    : getComputedStyle(document.body).backgroundColor;
  document.querySelectorAll('.menu a').forEach(elo => {
    const ativo = elo.hash === '#' + tela.menu;
    elo.classList.toggle('ativo', ativo);
    if (ativo) elo.setAttribute('aria-current', 'page');
    else elo.removeAttribute('aria-current');
  });
  scrollTo(0, 0);
  if (tela.depois) tela.depois();
}

function iniciarCasa(documento) {
  casa = conferir(documento);
  if (salvar() && navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(() => {});
  }
  if (location.hash && location.hash !== '#inicio') location.hash = 'inicio';
  else mostrar();
}

document.addEventListener('click', evento => {
  const alvo = evento.target.closest('button');
  if (!alvo) return;
  if (alvo.id === 'comecar') iniciarCasa(VAZIO);
  if (alvo.id === 'exemplo') iniciarCasa(EXEMPLO);
  if (alvo.id === 'apagar-exemplo') {
    perguntar('Apagar a família inventada? O que você cadastrou continua.', 'Apagar', () => {
      casa = semExemplo(casa, EXEMPLO);
      if (salvar()) mostrar();
    });
  }
  if (alvo.dataset.apagar) {
    const [lista, id] = alvo.dataset.apagar.split('-');
    const registro = casa[lista].find(r => r.id === Number(id));
    perguntar('Apagar ' + registro.nome + '?', 'Apagar', () => {
      casa[lista] = casa[lista].filter(r => r !== registro);
      if (salvar()) mostrar();
    });
  }
});

document.querySelectorAll('.menu a').forEach(elo => {
  elo.insertAdjacentHTML('afterbegin', icone(elo.dataset.icone));
});
addEventListener('beforeinstallprompt', evento => {
  evento.preventDefault();
  conviteAndroid = evento;
  if (location.hash === '#instalar') mostrar();
});
addEventListener('hashchange', mostrar);
mostrar();

// No testar.py o endereço é 127.0.0.1, e ali a cópia offline atrapalharia.
if ('serviceWorker' in navigator && location.hostname !== '127.0.0.1') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
