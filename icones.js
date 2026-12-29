// Ícones desenhados em SVG. Autor: Klinger M.

const TRACOS = {
  "inicio": '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
  "alerta": '<path d="M12 3.5L22 20.5H2z"/><path d="M12 10v5M12 17.8v.1"/>',
  "pessoas": '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 4.8a3.5 3.5 0 010 6.4M18 14.6c2.2.8 3.5 2.7 3.5 5.4"/>',
  "fone": '<path d="M5 3.5h3.5l2 5-2.5 1.8a12 12 0 005.7 5.7l1.8-2.5 5 2V19a2 2 0 01-2.2 2C10.5 20.3 3.7 13.5 3 5.7A2 2 0 015 3.5z"/>',
  "mais": '<path d="M4 7h16M4 12h16M4 17h16"/>',
  "seta": '<path d="M9 5l7 7-7 7"/>',
  "fechar": '<path d="M5 5l14 14M19 5L5 19"/>',
  "som": '<path d="M4 9.5v5h3.5l5 4v-13l-5 4zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>',
  "criança-perdida": '<circle cx="12" cy="6" r="3"/><path d="M12 9v7M7 12h10M12 16l-3 5M12 16l3 5"/>',
  "idoso-passando-mal": '<path d="M12 20S3.5 15 3.5 9A4.5 4.5 0 0112 6.8 4.5 4.5 0 0120.5 9c0 6-8.5 11-8.5 11z"/><path d="M6.5 12H10l1.5-3 2 5 1.2-2h2.8"/>',
  "faltou-luz": '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>',
  "vazamento": '<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 01-13 0C5.5 10 12 3 12 3z"/>',
  "documento-sumiu": '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
  "sair-agora": '<path d="M13 4H5v16h8M10 12h11M17 8l4 4-4 4"/>',
  "hospital": '<path d="M4 4h16v16H4zM12 8v8M8 12h8"/>',
  "casa": '<circle cx="8" cy="8" r="4.5"/><path d="M11.2 11.2L20 20M16 16l2.5-2.5"/>',
  "onde": '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  "etiqueta": '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2M20 14v6h-6v-2"/>',
  "copia": '<path d="M12 3v12M7 10.5l5 5 5-5M4 20h16"/>',
};

function icone(nome) {
  return '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true">' +
    (TRACOS[nome] || TRACOS.alerta) + '</svg>';
}
