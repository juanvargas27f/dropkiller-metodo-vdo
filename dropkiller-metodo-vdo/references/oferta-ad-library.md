# La O verificada en la Biblioteca de anuncios de Meta

La O (cuántos anunciantes pautan el producto en el país) se confirma en la **Biblioteca de anuncios de Meta** (Ad Library), no en Dropkiller. El Ads Killer de Dropkiller es una muestra: no está conectado a la biblioteca y se queda corto. En las pruebas:

| Producto (Colombia) | Dropkiller | Ad Library real |
|---|---|---|
| Luces solares mandala | 3 anunciantes, 0 a WhatsApp | 5 fanpages (4 operadores), 1 a WhatsApp |
| Pulmofloz | 47 anuncios, 7 fanpages | 61 anuncios; faltaban 3 fanpages, una con 16 anuncios lanzados el día anterior |

Un producto no se entrega como "pasa la O" sin este paso. Dropkiller sirve antes, como colador barato (si ya muestra más de 8 en un embudo, descarta sin ir a la biblioteca), y después, para ver landings, días activos y creativos.

## Qué palabras buscar

Un producto se pauta con muchos nombres. Busca **3 a 5 términos** por producto y une los resultados:

1. El nombre comercial o la marca tal como aparece en los listados ("pulmofloz", "renovia").
2. El nombre genérico que usaría un anunciante ("luces solares mandala", "ahorrador de energía").
3. Una variante corta o con otro orden ("lámpara solar mandala", "luz mandala").
4. El problema o beneficio, si el producto se vende sin nombrarlo ("jarabe para la tos y flemas"). Este trae ruido: sirve para descubrir nombres comerciales nuevos, no para contar.
5. Nombres que hayas visto en los anuncios de los pasos anteriores (las tiendas rebautizan el producto: "VitaMove", "LashMagnet").

Tres trucos de Juan para buscar mejor:

- **En el idioma del país**: un producto con nombre en inglés ("magnesium complex") se pauta con otras palabras ("magnesio"). Prueba también versiones cortas ("emisor de latidos" → "latidos").
- **Con palabras de dropshipper**: el término del producto más "contra entrega", "pago contra entrega", "paga al recibir" o "envío gratis". Quita ruido de marcas y servicios y encuentra a los competidores de contra entrega que no nombran el producto.
- **`/products/ <palabra>`**: filtra a anuncios que llevan a tiendas Shopify reales.

Cuidado con las marcas reconocidas: mucha gente vende la marca y no necesariamente ese producto.

Cuenta solo los anuncios que son de **ese** producto: mira el título y, si hay duda, abre el anuncio. Un término genérico trae productos parecidos que no compiten.

**Mide también a cada operador por dominio.** Las tiendas grandes pautan con varias fanpages hacia el mismo dominio, y la búsqueda por palabra solo ve los anuncios que nombran el producto. Busca el dominio de cada operador como término (vía B) o con `search_ads` de Dropkiller y `landingDomain`: en los ejemplos de Juan, una tienda pasó de 21 a 55 anuncios y otra de 61 a más de 600 al buscar por dominio. Una tienda que tiene 20 anuncios de un producto lo está probando; con 200 o 300, lo está escalando.

## Vía A — Conector de Meta Ads (`ads_library_search`)

Si la sesión tiene el conector oficial de Meta Ads, es la vía más rápida. Requiere que la cuenta conectada tenga una cuenta publicitaria activa.

- `search_terms`: el término
- `countries`: `["CO"]` (el país del usuario)
- `ad_active_status: "ACTIVE"`

No admite frase exacta: con un nombre corto o de marca ("sempre bela") trae ruido de cualquier anuncio con esas palabras, incluso en otros idiomas. Para esos, usa la vía B con `search_type=keyword_exact_phrase`.
- `limit: 50` (es el máximo, y no pagina)

El conector exige además unos campos propios en cada llamada (`client_conversation_id`, `client_model`, `advertiser_job`, `advertiser_request`): sigue su esquema. Cada respuesta de 50 anuncios ocupa unos 12 KB de contexto, así que úsalo con el término principal y deja las variantes para el navegador.

Devuelve `estimated_total_count` y, por anuncio, `page_name`, `page_id`, `ad_creative_link_title`, `ad_delivery_start_time` (en segundos desde 1970; conviértelo a fecha) y `ad_snapshot_url`.

- Si el total es ≤ 50, tienes todos los anuncios: cuenta `page_id` distintos.
- Si es > 50, ves solo una parte: los anunciantes que cuentes son un **mínimo**. Con más de 8 ya en esos 50, basta para descartar; si no, completa con la vía B.
- **No trae el destino del anuncio** (tienda o WhatsApp). Para separar embudos usa la vía B, o cruza cada fanpage con `search_ads` de Dropkiller (`landingUrl`), o abre el `ad_snapshot_url`.

Es una herramienta de consulta, no de extracción masiva: úsala para los 2 a 4 productos finalistas, no para todo el catálogo.

## Vía B — Navegador en la biblioteca pública

También sirve la extensión gratis de Dropkiller sobre la Ad Library: muestra los días activos de cada anuncio, el dominio, el filtro por WhatsApp o Shopify y la búsqueda por dominio. Si la persona la tiene instalada, puede hacer este paso ella misma.

Funciona con cualquier herramienta de navegador (Claude in Chrome o el navegador integrado). La biblioteca es pública; no hace falta iniciar sesión ni tocar la cuenta de nadie.

1. Abre, cambiando país y término (codifica los espacios como `%20`):

   ```
   https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=CO&q=luces%20solares%20mandala&search_type=keyword_unordered&media_type=all
   ```

   `keyword_unordered` exige todas las palabras en cualquier orden. Para un nombre genérico que trae ruido, usa `search_type=keyword_exact_phrase`.

2. Ejecuta en la página el contenido de `scripts/adlibrary_extraer.js` con la herramienta de JavaScript del navegador. Baja solo hasta cargar todos los anuncios y devuelve:

   - `total_que_dice_la_pagina` ("~35 resultados") y `anuncios_cargados`,
   - `anunciantes` y, por cada uno, número de anuncios, **destinos** (dominio de la tienda, `WHATSAPP`, `MENSAJE`, perfil), desde cuándo pauta y hasta dos **textos** de sus anuncios (sirven para quitar el ruido),
   - `completo`: si cargó al menos el 90% del total.

   La navegación borra lo que había en la página, así que el script se ejecuta de nuevo en cada búsqueda. Pégalo sin las líneas de comentario para ahorrar espacio, y encadena "navegar + ejecutar" en una sola llamada si el navegador tiene modo por lotes.

3. Compara `anuncios_cargados` con el total. Unos pocos de diferencia es normal (la biblioteca agrupa creativos idénticos en una tarjeta). Si falta mucho, vuelve a ejecutarlo: la página carga por tandas y a veces se queda a medias (en una prueba cargó 29 de 61 y dejó por fuera a un anunciante con 16 anuncios; a la segunda cargó 60). Si tras dos ejecuciones sigue sin cuadrar (el total de la página es aproximado, lleva "~"), no insistas: reporta "N cargados de ~T" y trata los anunciantes contados como un mínimo.
4. Con totales grandes el script tarda (2 segundos por tanda). Si la herramienta corta la ejecución, vuelve a correrlo: retoma desde donde quedó la página.

Si la página cambia y el script devuelve cero anunciantes con resultados a la vista, lee el texto de la página o toma una captura y cuenta a mano: cada tarjeta muestra el nombre de la fanpage, el botón y el dominio.

Cierra la pestaña al terminar.

## Si no hay ninguna de las dos vías

No inventes la O ni la des por buena con Dropkiller. Entrega el conteo de Dropkiller rotulado como **"sin verificar en Ad Library"** y los enlaces de búsqueda ya armados (uno por término) para que la persona los abra y confirme. Un producto en ese estado es "candidato", no "para testear".

## Cómo contar

1. Une los resultados de todos los términos por nombre de fanpage y dominio: la misma fanpage cuenta una vez.
1b. Quita el ruido antes de contar: lee los `textos` de cada fanpage y deja solo las que anuncian ese producto. Con términos genéricos la mayoría de resultados son otros productos.
2. Agrupa por **operador**: fanpages distintas que mandan al mismo dominio son una sola competencia (en las luces mandala, dos fanpages con nombres distintos mandaban a la misma tienda).
3. Separa por embudo: tienda/landing, WhatsApp (incluye "Enviar mensaje"), otros.
4. Aplica la regla: **más de 8 operadores en un embudo = demasiada competencia en ese embudo.** Si un embudo está libre, esa es la entrada.
5. Mira las fechas, y pesa a cada operador por la antigüedad de sus anuncios. Juan lee la antigüedad como prueba de que vende: "nadie deja un anuncio gastando sin vender más de 1 a 5 días", y un anuncio con más de 7 días activo es uno que funcionó. Entonces:
   - Operador con anuncios de **más de 7 días**: competencia confirmada.
   - Operador con todos sus anuncios de **menos de 7 días**: está probando; puede apagar la semana siguiente.
   - Reporta los dos grupos. Si los confirmados no llegan a 8 pero sumando los nuevos sí, entrégalo "con reserva": la competencia está entrando (esta cautela es de la skill, no una regla de Juan). Y revisa la competencia de nuevo el día en que vas a pautar.
5b. Los anunciantes internacionales (copy en otro idioma, otra moneda, tienda global) se listan aparte. No los mezcles con los locales en el conteo; si sumándolos el embudo pasa de 8, dilo.
5c. Una fanpage "(sin enlace)" no revela embudo: búscala en `search_ads` de Dropkiller por nombre o abre su anuncio.
6. Fíjate si el proveedor del producto aparece pautándolo.
7. Mira también **qué tipo de anuncios** corren: si los competidores solo tienen anuncios fríos (historias, el problema) y ninguno de oferta, la entrada puede ser atacar con un anuncio de oferta ("paga 1, lleva 2") a la audiencia que ellos ya calentaron. Es otra forma de embudo libre.
8. Mira a cuánto lo venden. Si los competidores lo venden muy por debajo de lo que tú puedes (Juan vio 30.000 contra 79.900 COP), no asumas que no saben costear: pueden haber importado mucho más barato. Si no puedes competir en precio, pasa a otro.

La biblioteca tampoco es infalible por palabra: un anunciante que no escribe el nombre del producto en el copy no aparece, y en una prueba Dropkiller tenía una fanpage que la búsqueda por palabra no devolvió. Por eso se **unen** las dos fuentes: el conteo final es Ad Library más lo que Dropkiller tenga y la biblioteca no.

## Cómo reportarlo

Por producto: términos buscados, total de anuncios activos por término, lista de operadores con su embudo, fecha de inicio y anuncios por dominio, su precio de venta, el gasto estimado (~2 USD por anuncio activo al día) y la fecha de la consulta. Di qué vía usaste y si el conteo es completo o un mínimo. Incluye el enlace de búsqueda de la biblioteca para que la persona lo abra.

## Lo que no se usa

- La **API oficial de la Ad Library** (`ads_archive`) solo devuelve anuncios comerciales entregados en la Unión Europea y el Reino Unido; fuera de ahí solo anuncios políticos. No sirve para Latinoamérica.
- Scrapers de terceros y repositorios que imitan la API interna de Meta: se rompen seguido y van contra las condiciones de Meta. Con las vías A y B no hacen falta.
