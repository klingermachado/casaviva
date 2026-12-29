// Guarda o CasaViva no aparelho para abrir sem internet. Autor: Klinger M.
//
// Mudou qualquer arquivo? Aumente o número da VERSAO. Sem isso, quem já
// instalou continua com a versão antiga.

importScripts('fotos.js');

const VERSAO = 'casaviva-3';
const ARQUIVOS = [
  './', 'index.html', 'estilo.css', 'icones.js', 'fotos.js', 'cenas.js', 'dados.js', 'qr.js', 'cofre.js', 'regras.js', 'app.js',
  'manifest.webmanifest', 'icones/icone-180.png', 'icones/icone-192.png',
  'icones/icone-512.png', 'fonte/barlow-500.woff2', 'fonte/barlow-600.woff2',
  'fonte/barlow-700.woff2', 'fonte/barlow-800.woff2', 'imagens/iphone-1.png', 'imagens/iphone-2.png',
  'imagens/android-1.png', 'imagens/icone.png'
];

addEventListener('install', evento => {
  evento.waitUntil(caches.open(VERSAO).then(guarda =>
    guarda.addAll(ARQUIVOS.concat(Object.values(FOTOS)).map(a => new Request(a, {cache: 'reload'})))));
});

addEventListener('activate', evento => {
  evento.waitUntil(caches.keys().then(nomes => Promise.all(nomes
    .filter(nome => nome.startsWith('casaviva-') && nome !== VERSAO)
    .map(nome => caches.delete(nome)))).then(() => clients.claim()));
});

addEventListener('fetch', evento => {
  const pedido = evento.request;
  if (pedido.method !== 'GET' || new URL(pedido.url).origin !== location.origin) return;
  evento.respondWith(caches.open(VERSAO).then(guarda =>
    guarda.match(pedido.mode === 'navigate' ? 'index.html' : pedido, {ignoreSearch: true}))
    .then(guardado => guardado || fetch(pedido)));
});
