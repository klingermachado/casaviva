# Programar um sistema pelo celular

Autor: Klinger M.

Neste guia você cria um sistema de verdade usando só o celular. No fim, ele tem ícone na tela, abre com um toque, funciona sem internet e roda em qualquer aparelho. O CasaViva foi montado com a mesma receita.

O exemplo é uma lista de compras. São três arquivos pequenos.

## Os aplicativos

| Etapa | iPhone | Android |
| --- | --- | --- |
| Escrever o código | Koder | Editor `nano`, dentro do Termux |
| Testar no aparelho | a-Shell | Termux |
| Enviar o código | a-Shell, com `lg2` | Termux, com `git` |
| Publicar | GitHub | GitHub |
| Usar | Safari | Chrome |

Todos são gratuitos. O Termux deve vir do [F-Droid](https://f-droid.org/packages/com.termux/). O terminal só serve para programar: quem usa o sistema pronto nunca precisa dele.

## Passo 1. Criar o repositório

Repositório é a pasta do projeto no GitHub.

1. Crie uma conta em [github.com](https://github.com).
2. No aplicativo GitHub, toque em **+** e em **Create repository**.
3. Dê o nome `minha-lista`, deixe **Public** e marque a criação com README.

## Passo 2. Trazer a pasta para o celular

Troque `SEU_USUARIO` pelo seu nome no GitHub.

iPhone, no a-Shell:

```sh
cd ~/Documents
lg2 clone https://github.com/SEU_USUARIO/minha-lista.git minha-lista
cd minha-lista
```

Android, no Termux:

```sh
pkg update
pkg install python git nano
git clone https://github.com/SEU_USUARIO/minha-lista.git minha-lista
cd minha-lista
```

## Passo 3. Escrever o código

No iPhone, abra a pasta pelo Koder: ela está no aplicativo Arquivos, em **No Meu iPhone, a-Shell**. No Android, crie cada arquivo com `nano nome-do-arquivo`.

**Arquivo 1: `index.html`.** É a tela e a lógica.

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Minha lista</title>
<link rel="manifest" href="manifest.webmanifest">
<style>
body { font: 20px sans-serif; margin: 24px; }
input, button { font: inherit; padding: 12px; }
li { padding: 12px 0; }
</style>
</head>
<body>
<h1>Minha lista</h1>
<form id="novo"><input id="nome" required><button>Adicionar</button></form>
<ul id="lista"></ul>
<script>
let itens = JSON.parse(localStorage.getItem('minha-lista') || '[]');
const lista = document.getElementById('lista');
const nome = document.getElementById('nome');

function mostrar() {
  localStorage.setItem('minha-lista', JSON.stringify(itens));
  lista.replaceChildren(...itens.map((item, i) => {
    const li = document.createElement('li');
    const apagar = document.createElement('button');
    li.textContent = item + ' ';
    apagar.textContent = 'Apagar';
    apagar.onclick = () => { itens.splice(i, 1); mostrar(); };
    li.append(apagar);
    return li;
  }));
}

document.getElementById('novo').onsubmit = evento => {
  evento.preventDefault();
  itens.push(nome.value);
  nome.value = '';
  mostrar();
};

mostrar();
if (location.hostname !== '127.0.0.1') navigator.serviceWorker?.register('sw.js');
</script>
</body>
</html>
```

O que cada parte faz: `localStorage` guarda os itens no aparelho. A última linha liga o arquivo 2, que faz funcionar sem internet.

**Arquivo 2: `sw.js`.** Guarda o sistema no aparelho.

```js
const VERSAO = 'minha-lista-1';
const ARQUIVOS = ['./', 'index.html', 'manifest.webmanifest'];

addEventListener('install', evento => evento.waitUntil(
  caches.open(VERSAO).then(guarda => guarda.addAll(ARQUIVOS))));

addEventListener('activate', evento => evento.waitUntil(
  caches.keys().then(nomes => Promise.all(nomes
    .filter(nome => nome.startsWith('minha-lista-') && nome !== VERSAO)
    .map(nome => caches.delete(nome))))));

addEventListener('fetch', evento => evento.respondWith(
  caches.open(VERSAO).then(guarda => guarda.match(evento.request))
    .then(guardado => guardado || fetch(evento.request))));
```

**Arquivo 3: `manifest.webmanifest`.** Diz o nome e pede para abrir em tela cheia.

```json
{
  "name": "Minha lista",
  "short_name": "Lista",
  "start_url": "./",
  "display": "standalone"
}
```

Para ter um ícone próprio, coloque duas imagens PNG na pasta, de 192 e 512 pixels, e siga o [manifesto do CasaViva](../manifest.webmanifest). No iPhone, é a linha `apple-touch-icon` do [index.html](../index.html). O Chrome do Android só oferece **Instalar app** quando existem os ícones.

## Passo 4. Testar no celular

Copie o arquivo [testar.py](../testar.py) para a sua pasta e rode:

```sh
python3 testar.py
```

A tela abre no próprio aparelho. No iPhone, ela abre dentro do a-Shell. Não use o Safari nesta hora: quando você sai do a-Shell, o iPhone pausa o teste.

Mudou o código? Salve e abra de novo. Para parar, aperte Control C.

## Passo 5. Enviar ao GitHub

O terminal pede um token no lugar da senha. No navegador, em github.com: **Settings, Developer settings, Personal access tokens, Fine-grained tokens**. Escolha só este repositório, dê a permissão **Contents: Read and write** e uma validade curta. Guarde no gerenciador de senhas e nunca escreva o token no código.

iPhone:

```sh
lg2 config user.name "Seu Nome"
lg2 config user.email "seu-email"
lg2 add .
lg2 commit -m "Primeira versão"
lg2 push origin
```

Android: os mesmos comandos, trocando `lg2` por `git`.

O e-mail fica público. O GitHub oferece um endereço que esconde o seu, em **Settings, Emails**.

**Se o terminal der erro**, use o navegador: em github.com, abra o repositório e toque em **Add file**. **Create new file** cria um arquivo e aceita pasta no nome, como `docs/guia.md`. **Upload files** envia imagens.

## Passo 6. Publicar

1. No navegador, abra o repositório em github.com.
2. Toque em **Settings** e em **Pages**.
3. Em **Source**, escolha **Deploy from a branch**.
4. Escolha a branch `main` e a pasta **/ (root)**. Toque em **Save**.

Em alguns minutos o sistema está no ar, em `https://SEU_USUARIO.github.io/minha-lista/`. Esse endereço funciona em qualquer celular ou computador.

## Passo 7. Colocar o ícone na tela

- **iPhone:** abra o endereço no Safari, botão de compartilhar, **Adicionar à Tela de Início**.
- **Android:** abra no Chrome, três pontos, **Adicionar à tela inicial**.

Ligue o modo avião e abra pelo ícone. Se abrir, está pronto.

## Quando mudar alguma coisa

1. Edite o arquivo.
2. Aumente o número da `VERSAO` no `sw.js`. Sem isso, quem já instalou continua vendo a versão antiga.
3. Repita `add`, `commit` e `push`.

A versão nova aparece depois que a pessoa abre o sistema com internet, fecha e abre de novo.

## Cuidados

- Tudo o que está num repositório público pode ser lido por qualquer pessoa. Nada de senha, telefone ou dado de verdade no código.
- O que o usuário digita fica no aparelho dele, não no GitHub. Por isso, ofereça um jeito de gerar cópia.
- Antes de mostrar o texto digitado na tela, use `textContent`, como no exemplo. Isso impede que alguém injete código.
