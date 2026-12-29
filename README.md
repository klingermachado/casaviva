# CasaViva

**O que fazer, para quem ligar e onde fica cada coisa quando acontece uma emergência em casa.**

Um sistema programado pelo celular, que funciona em iPhone, Android e computador. Abre com um toque e não precisa de internet.

<p align="center">
<img src="imagens/panico-animado.gif" width="300" alt="Animação: a pessoa toca em Pânico, escolhe Criança perdida e vê um passo de cada vez">
</p>

<p align="center">
<a href="https://klingermachado.github.io/casaviva/"><img src="imagens/botao-abrir.png" width="390" alt="Abrir o CasaViva"></a>
</p>

- [Colocar no celular](#colocar-no-celular)
- [Aprender a usar](#aprender-a-usar)
- [Programar um sistema assim pelo celular](docs/criar-app-no-celular.md)

## Colocar no celular

Precisa de internet só nesta hora. Não tem loja, conta nem senha.

### No iPhone

<p align="center"><img src="imagens/iphone-1.png" width="300" alt="Dedo tocando no botão de compartilhar"></p>

**1.** Abra [klingermachado.github.io/casaviva](https://klingermachado.github.io/casaviva/) no **Safari**. Toque no botão de compartilhar, o quadrado com uma seta para cima. Se não achar, toque antes nos três pontos.

<p align="center"><img src="imagens/iphone-2.png" width="300" alt="Dedo tocando em Adicionar à Tela de Início"></p>

**2.** Desça a lista e toque em **Adicionar à Tela de Início**. Se aparecer **Abrir como app web**, deixe ligado. Toque em **Adicionar**.

<p align="center"><img src="imagens/icone.png" width="300" alt="Ícone vermelho do CasaViva na tela do celular"></p>

**3.** Pronto. Abra sempre pelo ícone vermelho e faça o cadastro por lá.

### No Android

<p align="center"><img src="imagens/android-1.png" width="300" alt="Dedo tocando em Adicionar à tela inicial"></p>

**1.** Abra [klingermachado.github.io/casaviva](https://klingermachado.github.io/casaviva/) no **Chrome**. Toque nos três pontos e em **Adicionar à tela inicial** ou **Instalar app**.

**2.** Abra pelo ícone vermelho.

### No computador

Abra [klingermachado.github.io/casaviva](https://klingermachado.github.io/casaviva/) no navegador. No Chrome e no Edge, a barra de endereço oferece instalar.

## Aprender a usar

<p align="center"><img src="imagens/uso-1.png" width="300" alt="Dedo tocando no botão Pânico"></p>

**1. Experimente o Pânico.** Toque em **Pânico**, escolha o que aconteceu e vá tocando em **Próximo**. O celular lê o passo em voz alta. Cuidado: os botões 192, 193, 190 e 199 ligam de verdade.

<p align="center"><img src="imagens/uso-2.png" width="300" alt="Dedo tocando em Apagar a família inventada"></p>

**2. Apague a família inventada.** Se você abriu com o exemplo, desça até o fim da tela Início e toque em **Apagar a família inventada**. O que você já cadastrou continua.

<p align="center"><img src="imagens/uso-3.png" width="300" alt="Dedo tocando em Adicionar pessoa"></p>

**3. Cadastre as pessoas.** Nome, alergia, remédio e quem busca.

<p align="center"><img src="imagens/uso-4.png" width="300" alt="Dedo tocando em Adicionar contato"></p>

**4. Cadastre quem ligar.** Na ordem de ligação, 1 é a primeira pessoa e 2 é a segunda. Essas duas saem no cartão.

<p align="center"><img src="imagens/uso-5.png" width="300" alt="Dedo tocando em A casa"></p>

**5. Conte como é a casa.** Onde desliga a água, a luz e o gás, e quem tem a chave reserva.

<p align="center"><img src="imagens/uso-6.png" width="300" alt="Dedo tocando em Onde fica"></p>

**6. Diga onde ficam as coisas.** Documento, remédio, garantia, lanterna. Com data de vencimento, ele avisa 30 dias antes.

<p align="center"><img src="imagens/uso-7.png" width="300" alt="Cartão de emergência pronto"></p>

**7. Faça o cartão.** Na tela Início, toque no nome da pessoa e em **Salvar como imagem** ou **Imprimir**. Deixe um na geladeira, um na mochila e um na carteira. O papel funciona até com o celular descarregado.

### Etiqueta NFC, opcional

Quem encostar o celular na etiqueta abre o cartão da pessoa, com alergia, remédio e o botão de ligar. Serve para mochila, carteira e chaveiro. Funciona em iPhone XS ou mais novo e em Android com NFC.

1. Compre uma etiqueta **NTAG215** regravável.
2. No CasaViva, toque no nome da pessoa e desça até **Etiqueta NFC**.
3. No Chrome do Android, toque em **Gravar etiqueta** e encoste. No iPhone, toque em **Copiar link da etiqueta** e grave com um aplicativo gratuito, como o NFC Tools, em gravar, adicionar registro, URL.
4. Teste com outro celular antes de colar.

Os dados do cartão ficam escritos na etiqueta, na parte do link que o navegador não envia ao servidor. Mudou telefone ou remédio? Grave de novo.

### Passar para o celular da família

Cada celular tem o seu cadastro. Para não digitar tudo de novo:

1. No celular que já tem o cadastro: **Mais**, **Cópia e outro celular**, **Gerar cópia**. Mande o arquivo só para quem mora com você.
2. No outro celular: instale o CasaViva, abra a mesma tela e toque em **Escolher arquivo**.

Faça uma cópia de vez em quando. Se perder o celular ou apagar o aplicativo, o cadastro some junto. O arquivo tem telefone, endereço e onde fica a chave, sem senha: não mande em grupo.

## Programado pelo celular

Estes aplicativos bastam para criar, testar e publicar um sistema como este, sem computador e sem pagar nada:

| Aplicativo | Papel |
| --- | --- |
| **Koder** | Editar os arquivos do código |
| **a-Shell** | Ver o sistema rodando no iPhone e enviar o código ao GitHub |
| **GitHub** | Guardar o código e publicar o sistema de graça na internet |
| **Safari** | Testar e colocar o ícone na tela |
| **Termux** | No Android, faz o papel do a-Shell |

**Quem usa o CasaViva não precisa de nenhum deles.** São só para quem programa.

O passo a passo, com um exemplo completo para copiar, está em [Programar um sistema pelo celular](docs/criar-app-no-celular.md).

## Limites

- Os planos são orientação geral, não treinamento de primeiros socorros. Em emergência, ligue primeiro: 192, 193 ou 190.
- Com o celular bloqueado, outra pessoa não abre o CasaViva. Por isso o cartão de papel é importante.
- O cadastro fica no aparelho, sem senha própria. A proteção é o bloqueio do celular.
- No iPhone, o cadastro feito no Safari não passa para o ícone. Instale primeiro e cadastre depois.
- A voz usa o português instalado no aparelho. Sem ele, o passo continua na tela.
- A etiqueta NFC abre o cartão no navegador e precisa de internet no celular de quem encosta. Deixe o papel junto.

<details>
<summary><strong>Para quem programa: arquivos</strong></summary>

HTML, CSS e JavaScript puros, sem biblioteca e sem etapa de montagem.

- `index.html`: a página única.
- `app.js`: telas e botões.
- `regras.js`: cadastro, cartão, etiqueta e cópia, sem nada de tela.
- `tests/testes.js`: testes automáticos. Rodar com `node tests/testes.js`.
- `dados.js`: planos de emergência e família inventada.
- `qr.js`: gerador de QR Code.
- `estilo.css`, `icones.js` e `cenas.js`: visual e ilustrações.
- `fotos.js`: diz qual foto da pasta `fotos` entra em cada tela. São imagens ilustrativas, com pessoas fictícias.
- `fonte`: a letra Barlow.
- `sw.js`: guarda tudo no aparelho para abrir sem internet. Ao mudar qualquer arquivo, aumente o número da `VERSAO`.
- `manifest.webmanifest`: nome e ícone do aplicativo instalado.
- `testar.py`: mostra o sistema no próprio celular enquanto se programa.

Fontes dos planos: [cartilha de pessoas desaparecidas do Ministério da Justiça](https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/diagramacao-cartilha-desaparecidos-2.pdf) e [SAMU 192](https://www.gov.br/saude/pt-br/composicao/saes/samu-192).

</details>

## Autor

Klinger M., de Criciúma, Santa Catarina. Gerente administrativo, dados, BI, Python e SQL desde 2001.

Licença MIT. A fonte Barlow tem licença própria, em `fonte/LICENCA-OFL.txt`. Use, copie, melhore e cuide da sua casa.
