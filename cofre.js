// Protege a cópia de segurança com senha. Autor: Klinger M.
//
// Usa a criptografia do próprio navegador: AES-GCM de 256 bits, com a chave
// tirada da senha por PBKDF2. Sem a senha, ninguém abre, nem quem fez o app.

const COFRE = (() => {
  const VOLTAS = 600000;
  const texto = new TextEncoder();
  const paraTexto = bytes => btoa(Array.from(new Uint8Array(bytes),
    b => String.fromCharCode(b)).join(''));
  const paraBytes = valor => Uint8Array.from(atob(valor), c => c.charCodeAt(0));

  async function chave(senha, sal, voltas) {
    const base = await crypto.subtle.importKey('raw',
      texto.encode(senha.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      {name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: voltas}, base,
      {name: 'AES-GCM', length: 256}, false, ['encrypt', 'decrypt']);
  }

  async function fechar(documento, senha) {
    const sal = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const dados = await crypto.subtle.encrypt({name: 'AES-GCM', iv},
      await chave(senha, sal, VOLTAS), texto.encode(JSON.stringify(documento)));
    return {casaviva: 'copia-com-senha', versao: 1, voltas: VOLTAS,
      sal: paraTexto(sal), iv: paraTexto(iv), dados: paraTexto(dados)};
  }

  const protegida = documento =>
    Boolean(documento) && documento.casaviva === 'copia-com-senha';

  // Senha errada e arquivo adulterado dão o mesmo erro.
  async function abrir(documento, senha) {
    const voltas = Number(documento.voltas);
    if (documento.versao !== 1 || !(voltas >= 100000 && voltas <= 5000000)) {
      throw new Error('Formato desconhecido.');
    }
    const aberto = await crypto.subtle.decrypt(
      {name: 'AES-GCM', iv: paraBytes(documento.iv)},
      await chave(senha, paraBytes(documento.sal), voltas), paraBytes(documento.dados));
    return JSON.parse(new TextDecoder().decode(aberto));
  }

  return {fechar, abrir, protegida};
})();

if (typeof module !== 'undefined') module.exports = COFRE;
