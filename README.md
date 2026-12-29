# CasaViva

<img src="fotos/inicio.jpg" alt="Rua à noite, criança na janela e ambulância chegando" width="780">

Eu fiz o CasaViva pensando na hora em que a casa pega a gente de surpresa. Cai a luz, um cano estoura, alguém passa mal. Nessa hora ninguém lembra onde fica o registro, qual é o remédio certo ou para quem ligar primeiro.

Então eu juntei tudo num lugar só. O CasaViva guarda as pessoas da casa, os contatos de emergência, os remédios, os documentos importantes e os passos do que fazer quando alguma coisa dá errado. Também anota onde cada coisa fica guardada, porque na pressa a memória falha mesmo.

Ele abre no celular e funciona sem internet. Não pede conta, não manda nada para nuvem nenhuma e não fica pedindo permissão toda hora. O que você cadastra fica no seu aparelho.

Abra o CasaViva aqui: https://klingermachado.github.io/casaviva/

## A nova cara dele

Nesta versão eu troquei os desenhos por imagens realistas, com pessoas fictícias. A tela de início mostra o socorro chegando, a de pânico mostra a situação de emergência e cada parte do aplicativo ganhou uma imagem que combina com o assunto. Ficou mais fácil de reconhecer onde você está, principalmente para quem não tem muita intimidade com celular.

<p>
  <img src="fotos/idoso.jpg" alt="Senhor com a mão no peito e familiar ao telefone" width="380">
  <img src="fotos/crianca.jpg" alt="Criança perdida no shopping" width="380">
</p>

<p>
  <img src="fotos/luz.jpg" alt="Lanterna iluminando o quadro de luz no escuro" width="380">
  <img src="fotos/documento.jpg" alt="Mãos procurando papéis na gaveta" width="380">
</p>

## O que dá para guardar

Dá para cadastrar cada pessoa da casa com alergia, remédio, observação e quem busca, e os contatos na ordem em que devem ser chamados. Dá para anotar onde ficam a caixa de ferramentas, a lanterna, as chaves reservas e tudo aquilo que some justamente quando a gente precisa.

O que tem data de vencimento, como remédio e garantia, aparece na tela inicial 30 dias antes. Quando algo foge do normal, o botão de pânico mostra os passos em ordem, com telefone grande na tela para ligar sem ficar procurando.

<img src="imagens/panico-animado.gif" alt="A tela de pânico em uso" width="390">

## Como colocar no celular

Precisa de internet só nesta hora. Não tem loja, conta nem senha. Abra o endereço acima no navegador do aparelho. No iPhone, use o Safari, toque em compartilhar e escolha adicionar à tela de início. Se aparecer a opção de abrir como aplicativo da web, deixe ligada. No Android, abra o menu do Chrome e escolha adicionar à tela inicial ou instalar o aplicativo. Depois disso ele abre pelo ícone vermelho, como qualquer outro aplicativo, mesmo sem internet.

<p>
  <img src="imagens/iphone-1.png" alt="Tocando no botão de compartilhar no iPhone" width="250">
  <img src="imagens/iphone-2.png" alt="Tocando em adicionar à tela de início" width="250">
  <img src="imagens/android-1.png" alt="Adicionando à tela inicial no Android" width="250">
</p>

Se quiser só olhar antes de cadastrar, tem uma família inventada lá dentro. Dá para passear pelas telas e entender como funciona sem colocar dado nenhum seu. As telas abaixo já são da cara nova, com as fotos.

<p>
  <img src="imagens/uso-1.png" alt="Tela inicial do CasaViva" width="250">
  <img src="imagens/uso-2.png" alt="Apagando a família inventada" width="250">
  <img src="imagens/uso-3.png" alt="Cadastrando as pessoas da casa" width="250">
</p>

## Cartão e etiqueta de emergência

Cada pessoa tem um cartão com alergia, remédio e telefones. Dá para imprimir ou salvar como imagem e deixar na mochila, na carteira e na geladeira. O papel funciona até com o celular descarregado.

Quem quiser pode gravar o cartão numa etiqueta NFC. Quem encostar o celular abre o cartão com o botão de ligar. A etiqueta não tem senha: qualquer um que encostar lê. Por isso o aplicativo deixa escolher o que vai nela e avisa quando encontra coisa que não deveria estar ali, como escola, endereço ou documento.

## Seus dados ficam com você

Não tem servidor meu guardando cadastro de ninguém. O que você escreve só sai do aparelho se você mandar uma cópia, imprimir um cartão ou gravar uma etiqueta.

- **Cópia com senha.** A cópia de segurança sai criptografada. Anote a senha: sem ela ninguém abre, nem eu.
- **Perdeu ou trocou de celular?** Tem uma tela que explica o que fazer, passo a passo.
- **Vai vender ou dar o aparelho?** Dá para apagar todos os dados, com confirmação.
- **O aplicativo não tem senha própria.** A proteção é o bloqueio do celular. Use um.

## De onde vêm os passos de emergência

Os sete planos foram revisados com base em orientação pública do Ministério da Saúde, do Ministério da Justiça, de Corpos de Bombeiros e de órgãos estaduais. Os links estão no aplicativo, no fim da tela de Pânico.

Eles são orientação geral, não curso de primeiros socorros, e ainda não foram conferidos por bombeiro nem por profissional de saúde. Em emergência, vale o que o atendente do 190, 192 ou 193 disser.

## Para quem gosta de mexer no código

O CasaViva é feito com páginas simples, sem etapa de construção. É abrir o arquivo index.html e ele roda. As fotos novas ficam na pasta fotos e as telas de exemplo ficam na pasta imagens. Também deixei um guia de como eu programei tudo pelo celular em docs/criar-app-no-celular.md.

Para ver o sistema no próprio celular enquanto mexe, rode `python3 testar.py`. Para conferir se está tudo de pé, rode `node tests/testes.js`. Mudou algum arquivo? Aumente o número da `VERSAO` no `sw.js`, senão quem já instalou continua na versão antiga. Eu fiz e testei muito pelo iPhone, usando o a-Shell, e no Android ele também roda bem pelo Termux para quem quiser mexer.

## Licença

O código está sob a licença MIT, que está no arquivo LICENSE. A fonte Barlow tem licença própria, em `fonte/LICENCA-OFL.txt`. Pode usar, estudar e adaptar para a sua casa.

Fiz para a minha família e deixo aqui para quem quiser usar na sua também. Se ajudar numa hora difícil, já valeu o trabalho.

Klinger M.
