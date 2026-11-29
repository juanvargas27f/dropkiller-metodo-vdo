// Cuenta anunciantes en una pagina de resultados de la Biblioteca de anuncios de Meta.
// Uso: abrir la busqueda en el navegador y ejecutar este codigo en la pagina (herramienta
// de JavaScript del navegador). Devuelve total de anuncios, anunciantes y, por anunciante,
// cuantos anuncios tiene, a donde manda (dominio o WHATSAPP) y desde cuando pauta.
// Solo lee lo que la pagina publica muestra; no inicia sesion ni envia nada.
// Por anunciante devuelve tambien hasta dos fragmentos del texto de sus anuncios, para
// descartar ruido cuando el termino es generico. La salida va compacta para ahorrar contexto.
// La navegacion borra el contexto de la pagina: hay que ejecutarlo de nuevo en cada busqueda.
const idRe = /(Identificador de la biblioteca|Library ID|ID da biblioteca)[:\s]+(\d+)/i;
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

// La pagina carga los anuncios por tandas al bajar. Baja hasta que el conteo no cambie en
// 3 pasadas seguidas (una sola pasada quieta no basta: la tanda siguiente tarda en llegar).
let previo = -1;
let quietas = 0;
for (let i = 0; i < 80 && quietas < 3; i++) {
  window.scrollTo(0, document.body.scrollHeight);
  await dormir(2000);
  const n = (document.body.innerText.match(new RegExp(idRe.source, "gi")) || []).length;
  quietas = n === previo ? quietas + 1 : 0;
  previo = n;
}

const destino = (a) => {
  try {
    const u = new URL(a.href);
    if (/wa\.me|wa\.link|whatsapp\.com/.test(u.hostname)) return "WHATSAPP";
    const real = u.searchParams.get("u"); // enlaces salientes pasan por l.facebook.com/l.php?u=
    if (!real) return null;
    const h = new URL(real).hostname.replace(/^www\./, "");
    if (/wa\.me|wa\.link|whatsapp\.com/.test(h)) return "WHATSAPP";
    if (/instagram\.com|facebook\.com|fb\.me|m\.me/.test(h)) return "PERFIL/MENSAJE:" + h;
    return h;
  } catch (e) {
    return null;
  }
};

const hojas = [...document.querySelectorAll("span,div")].filter(
  (e) => e.children.length === 0 && idRe.test(e.textContent)
);
const anuncios = {};
for (const el of hojas) {
  const id = el.textContent.match(idRe)[2];
  let c = el;
  for (let k = 0; k < 12 && c.parentElement; k++) {
    c = c.parentElement;
    if (c.querySelector('a[href*="facebook.com/"]') && c.innerText.length > 200) break;
  }
  const pagina = [...c.querySelectorAll('a[href*="facebook.com/"]')].find(
    (a) => !/l\.php|ads\/library/.test(a.href) && a.innerText.trim()
  );
  let destinos = [...new Set([...c.querySelectorAll("a")].map(destino).filter(Boolean))];
  const texto = c.innerText;
  if (!destinos.length) {
    // Sin enlace saliente: los anuncios de mensajes muestran el boton pero no una URL.
    destinos = [/whatsapp/i.test(texto) ? "WHATSAPP" : /enviar mensaje|send message|messenger/i.test(texto) ? "MENSAJE" : "(sin enlace)"];
  }
  const desde = (texto.match(/(En circulación desde el|Started running on)\s+([^\n·]+)/i) || [])[2] || "";
  // Texto del anuncio: lo que sigue a "Publicidad"/"Sponsored" dentro de la tarjeta.
  const cuerpo = (texto.split(/\n(?:Publicidad|Sponsored|Patrocinado)\n/i)[1] || "").replace(/\s+/g, " ").trim().slice(0, 90);
  anuncios[id] = { pagina: pagina ? pagina.innerText.trim().split("\n")[0] : "?", destinos, desde: desde.trim(), cuerpo };
}

const anunciantes = {};
for (const a of Object.values(anuncios)) {
  const p = (anunciantes[a.pagina] = anunciantes[a.pagina] || { anuncios: 0, destinos: {}, desde: [], textos: [] });
  p.anuncios++;
  a.destinos.forEach((d) => (p.destinos[d] = (p.destinos[d] || 0) + 1));
  if (a.desde) p.desde.push(a.desde);
  if (a.cuerpo && p.textos.length < 2 && !p.textos.includes(a.cuerpo)) p.textos.push(a.cuerpo);
}
for (const p of Object.values(anunciantes)) p.desde = [...new Set(p.desde)].slice(0, 4);

const totalTxt = (document.body.innerText.match(/~?\s*[\d.,]+\s*(resultados?|results?)\b/i) || [""])[0];
const totalNum = parseInt(totalTxt.replace(/[^\d]/g, ""), 10) || 0;
({
  total_que_dice_la_pagina: totalTxt,
  anuncios_cargados: Object.keys(anuncios).length,
  // El total de la pagina es aproximado ("~"). Si tras dos ejecuciones siguen faltando, el conteo es un minimo.
  completo: totalNum > 0 && Object.keys(anuncios).length >= totalNum * 0.9,
  anunciantes: Object.keys(anunciantes).length,
  detalle: anunciantes,
});
