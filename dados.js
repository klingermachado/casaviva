// Planos de emergência e família de exemplo. Autor: Klinger M.
//
// Para mudar um plano, edite os passos aqui. A família é inventada.

const PLANOS = [
  {
    titulo: "Criança perdida",
    cenario: "criança-perdida",
    passos: [
      "Chame pelo nome bem alto e peça ajuda a quem está perto.",
      "Avise o segurança ou funcionário mais perto. Descreva a roupa e peça para vigiarem as saídas.",
      "Não achou? Ligue 190 agora. Não existe tempo mínimo de espera. Diga nome, idade, roupa e lugar.",
      "Deixe uma pessoa no último lugar onde a criança foi vista.",
      "Avise os contatos da família e mande uma foto recente."
    ]
  },
  {
    titulo: "Idoso passando mal",
    cenario: "idoso-passando-mal",
    passos: [
      "Ligue 192, o SAMU. Diga o endereço, a idade e o que está acontecendo. Siga o que o atendente orientar.",
      "Se a pessoa não responde ou não respira normalmente, diga isso ao 192 na mesma hora e fique na linha.",
      "Não dê comida, bebida nem remédio sem orientação do 192.",
      "Se está acordada, ajude a ficar confortável e afrouxe a roupa. Não deixe a pessoa sozinha.",
      "Destranque a porta e separe a lista de remédios para a equipe.",
      "Avise o contato de emergência da família."
    ]
  },
  {
    titulo: "Faltou luz",
    cenario: "faltou-luz",
    passos: [
      "Se alguém depende de aparelho para respirar, ligue 192 agora e avise que faltou luz.",
      "Pegue a lanterna no lugar cadastrado. Não use vela perto de cortina.",
      "Confira o disjuntor no quadro de luz. Se caiu, levante uma vez só.",
      "Desligue aparelhos sensíveis da tomada para não queimar quando voltar.",
      "Não abra a geladeira à toa. Comida aguenta algumas horas fechada.",
      "Se a rua inteira está sem luz, ligue para a companhia de energia."
    ]
  },
  {
    titulo: "Vazamento de água",
    cenario: "vazamento",
    passos: [
      "Água perto de tomada ou fio? Não pise na água. Desligue o disjuntor geral, se der para chegar nele em lugar seco.",
      "Feche o registro geral da água, no lugar cadastrado no CasaViva.",
      "Tire do chão o que molhar e estragar: documento, remédio, aparelho.",
      "Ligue para o encanador de confiança da lista de contatos.",
      "Fotografe o estrago, para garantia e seguro."
    ]
  },
  {
    titulo: "Não acho um documento",
    cenario: "documento-sumiu",
    passos: [
      "Procure no lugar cadastrado no CasaViva antes de revirar a casa.",
      "Confira bolsa, mochila e bolso da roupa usada por último.",
      "Separe a foto do documento, se você guardou uma no celular.",
      "Documento perdido fora de casa: registre boletim de ocorrência online.",
      "Depois de achar, devolva para o lugar certo e atualize o cadastro."
    ]
  },
  {
    titulo: "Preciso sair agora",
    cenario: "sair-agora",
    passos: [
      "Pegue documento, remédio de uso contínuo e carregador do celular.",
      "Confira se o fogão está desligado e feche o gás se for demorar.",
      "Tranque portas e janelas. Avise o vizinho de confiança.",
      "Deixe água e comida para o animal, no lugar de sempre.",
      "Mande mensagem para o contato principal dizendo para onde vai."
    ]
  },
  {
    titulo: "Pai ou mãe no hospital",
    cenario: "hospital",
    passos: [
      "Ligue para quem busca as crianças, na ordem cadastrada no CasaViva.",
      "Avise a escola quem vai buscar hoje, com nome completo.",
      "Separe remédio, roupa e documento de quem ficou em casa.",
      "Deixe a chave reserva com o vizinho de confiança.",
      "Anote nome do hospital, quarto e telefone no CasaViva."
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

if (typeof module !== 'undefined') module.exports = {PLANOS, EXEMPLO};
