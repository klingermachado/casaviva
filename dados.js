// Planos de emergência e família de exemplo. Autor: Klinger M.
//
// Regras para escrever um passo: uma ação por vez, frase curta, palavra
// simples, risco de vida primeiro. Ao mudar um plano, confira numa fonte
// oficial, atualize REVISADO e aumente a VERSAO no sw.js.

const REVISADO = '29/12/2026';

const FONTES = {
  justica: ['Ministério da Justiça: pessoas desaparecidas',
    'https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/diagramacao-cartilha-desaparecidos-2.pdf'],
  samu: ['Ministério da Saúde: SAMU 192',
    'https://www.gov.br/saude/pt-br/composicao/saes/samu-192'],
  avc: ['Ministério da Saúde: AVC',
    'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/avc'],
  rsluz: ['Governo do RS: acidentes com energia elétrica',
    'https://estado.rs.gov.br/saiba-como-agir-para-evitar-acidentes-com-energia-eletrica-durante-eventos-climaticos-severos'],
  eletrica: ['Neoenergia: curto-circuito em casa',
    'https://neoenergia.com/en/seguranca/incendio'],
  geladeira: ['Secretaria da Saúde de SP: falta de energia e alimentos',
    'https://www.saude.sp.gov.br/resources/cve-centro-de-vigilancia-epidemiologica/areas-de-vigilancia/doencas-transmitidas-por-agua-e-alimentos/folder/energia_folder.pdf'],
  enchente: ['Secretaria da Saúde do RS: religar a luz depois da água',
    'https://saude.rs.gov.br/upload/arquivos/202406/10141303-guia-basico-10-06-24.pdf'],
  gas: ['Bombeiros de MG: botijão de gás',
    'https://www.bombeiros.mg.gov.br/storage/files/13/Cartilha%20de%20Dicas%20Preventivas%20-%20Botij%C3%A3o%20de%20G%C3%A1s%20-%20MOBILE.pdf'],
  gas2: ['Bombeiros da Bahia: ambientes domésticos',
    'https://www.ba.gov.br/bombeiros/ambientes-domesticos']
};

const PLANOS = [
  {
    titulo: 'Criança perdida',
    cenario: 'criança-perdida',
    fontes: ['justica'],
    passos: [
      'Chame pelo nome bem alto. Peça ajuda a quem está perto.',
      'Fale com um segurança ou funcionário. Diga como é a roupa. Peça para vigiarem as saídas.',
      'Não achou? Ligue 190 agora. Não precisa esperar 24 horas.',
      'Diga ao 190 o nome, a idade, a roupa e onde a criança foi vista.',
      'Uma pessoa fica no último lugar onde ela foi vista. As outras procuram por perto.',
      'Avise a família e mande uma foto recente.',
      'Ainda não achou? Registre na delegacia. Quando achar, avise a polícia.'
    ]
  },
  {
    titulo: 'Idoso passando mal',
    cenario: 'idoso-passando-mal',
    fontes: ['samu', 'avc'],
    passos: [
      'Ligue 192 agora. Diga o endereço, a idade e o que está acontecendo.',
      'Não responde ou não respira direito? Conte ao 192. Ponha no viva-voz e faça o que mandarem.',
      'Boca torta, braço fraco, fala enrolada ou dor no peito? Conte ao 192 e diga a hora em que começou.',
      'Não dê comida, água nem remédio, a não ser que o 192 mande.',
      'Fique junto. Não deixe a pessoa andar. Afrouxe a roupa.',
      'Destranque a porta e separe a lista de remédios.',
      'Piorou? Ligue 192 de novo. Depois avise a família.'
    ]
  },
  {
    titulo: 'Faltou luz',
    cenario: 'faltou-luz',
    fontes: ['rsluz', 'eletrica', 'geladeira'],
    passos: [
      'Alguém usa aparelho para respirar? Ligue 192 agora.',
      'Cheiro de queimado, fumaça, faísca ou água perto dos fios? Não mexa no quadro de luz. Saia de perto e ligue 193.',
      'Use lanterna. Vela pode causar incêndio.',
      'Os vizinhos também estão sem luz? Ligue para a companhia de energia e espere. Fio caído: fique longe.',
      'Só a sua casa? Chame um adulto. Criança não mexe no quadro de luz.',
      'Adulto: olhe o quadro. Molhado, quente, com cheiro ou marca escura? Não mexa e chame um eletricista.',
      'Tudo seco e normal? Tire os aparelhos da tomada e ligue o disjuntor uma vez.',
      'Caiu de novo? Não insista. Deixe desligado e chame um eletricista.',
      'Geladeira fechada aguenta até 4 horas. Depois disso, jogue fora carne, leite e comida pronta.'
    ]
  },
  {
    titulo: 'Vazamento de água',
    cenario: 'vazamento',
    fontes: ['rsluz', 'enchente'],
    passos: [
      'Água perto de tomada, fio ou aparelho? Não pise na água e não toque em nada.',
      'O disjuntor geral está em lugar seco? Um adulto desliga, sem pisar no molhado. Se não der, saia e ligue 193.',
      'Feche o registro geral da água. O lugar está na tela Início, em Onde desligar.',
      'Teto estufado ou pingando muito? Saia de baixo.',
      'Com a luz desligada, tire do chão documentos, remédios e o que puder molhar.',
      'Chame um encanador. Fotografe o estrago.',
      'Molhou tomada ou fio? Só ligue a luz depois que secar e um eletricista olhar.'
    ]
  },
  {
    titulo: 'Não acho um documento',
    cenario: 'documento-sumiu',
    fontes: [],
    passos: [
      'Olhe no lugar cadastrado, em Mais, Onde fica.',
      'Procure na bolsa, na mochila e na roupa que usou por último.',
      'Perdeu na rua ou foi roubado? Registre boletim de ocorrência, na delegacia ou pela internet.',
      'Sumiu cartão do banco junto? Ligue para o banco e bloqueie.',
      'Não achou? Peça a segunda via.',
      'Achou? Guarde no lugar certo.'
    ]
  },
  {
    titulo: 'Preciso sair agora',
    cenario: 'sair-agora',
    fontes: ['gas', 'gas2'],
    passos: [
      'Fogo, fumaça ou cheiro de gás? Saia já com todo mundo. Não pegue nada.',
      'Cheiro de gás: não acenda nem apague a luz. Não use o celular lá dentro. Se der, deixe a porta aberta.',
      'Já do lado de fora, ligue 193. Não volte para dentro.',
      'Alguém está ameaçando você? Vá para um lugar seguro e ligue 190.',
      'Não é nada disso? Pegue documento, remédio, celular e carregador.',
      'Desligue o fogão, feche o gás e tranque a casa. Leve o animal ou deixe água e comida.',
      'Avise a família para onde você vai.'
    ]
  },
  {
    titulo: 'Pai ou mãe no hospital',
    cenario: 'hospital',
    fontes: [],
    passos: [
      'Quem está com as crianças agora? Criança pequena não fica sozinha.',
      'Ligue para quem busca, na ordem da lista de contatos.',
      'Avise a escola quem vai buscar. Diga o nome completo.',
      'Separe documento, cartão do SUS ou do plano e a lista de remédios.',
      'Anote num papel o nome do hospital, o quarto e o telefone.',
      'Alguém em casa toma remédio? Separe e anote o horário.',
      'Combine quem dorme com as crianças e quem fica com a chave.'
    ]
  }
];

const EXEMPLO = {
  pessoas: [
    {
      id: 1,
      exemplo: true,
      nome: "Maria Exemplo",
      tipo: "criança",
      alergia: "dipirona",
      "remédio": "bombinha de asma na mochila",
      observacao: "Tem asma, usa óculos",
      quem_busca: "Mãe Ana, depois avó Rosa, depois vizinha Marta"
    },
    {
      id: 2,
      exemplo: true,
      nome: "José Exemplo",
      tipo: "idoso",
      alergia: "nenhuma conhecida",
      "remédio": "losartana de manhã",
      observacao: "Pressão alta, anda devagar",
      quem_busca: "Filha Ana"
    }
  ],
  contatos: [
    {
      id: 1,
      exemplo: true,
      nome: "Ana Exemplo",
      telefone: "11 90000-0001",
      relacao: "mãe",
      prioridade: 1
    },
    {
      id: 2,
      exemplo: true,
      nome: "Rosa Exemplo",
      telefone: "11 90000-0002",
      relacao: "avó",
      prioridade: 2
    },
    {
      id: 3,
      exemplo: true,
      nome: "Marta Exemplo",
      telefone: "11 90000-0003",
      relacao: "vizinha de confiança",
      prioridade: 3
    }
  ],
  itens: [
    {
      id: 1,
      exemplo: true,
      nome: "Certidões e documentos",
      categoria: "documento",
      onde_fica: "pasta azul, gaveta do quarto",
      vence_em: "",
      observacao: "Foto de cada documento guardada no celular"
    },
    {
      id: 2,
      exemplo: true,
      nome: "Remédios do José",
      categoria: "remédio",
      onde_fica: "caixa branca, armário do banheiro",
      vence_em: "",
      observacao: "Lista completa colada dentro da tampa"
    },
    {
      id: 3,
      exemplo: true,
      nome: "Garantia da geladeira",
      categoria: "garantia",
      onde_fica: "pasta azul, gaveta do quarto",
      vence_em: "",
      observacao: "Nota fiscal junto com a garantia"
    }
  ],
  casa: {
    desligar_agua: "registro no quintal, atrás do tanque",
    desligar_luz: "quadro de disjuntores, corredor",
    desligar_gas: "botijão na área de serviço",
    chave_reserva: "com a vizinha Marta",
    vizinho_confianca: "Marta, casa ao lado",
    ponto_encontro: "praça em frente a escola",
    endereco: "Rua Exemplo, 100, Bairro Exemplo"
  }
};

if (typeof module !== 'undefined') module.exports = {PLANOS, EXEMPLO, FONTES, REVISADO};
