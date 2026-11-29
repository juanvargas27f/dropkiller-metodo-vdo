# Rutas de búsqueda

Todas terminan igual: el producto encontrado pasa por **V, D y O** en el país y la plataforma del usuario (pasos 2 y 3 de SKILL.md). Una ruta solo cambia de dónde salen los candidatos.

Contenido: 1. Catálogo · 2. Store Radar dropshipping de otros países · 3. Tiendas de marca · 4. Ads Killer · 5. TikTok Shop · 6. Arbitraje entre países · 7. España (Dropi Pro) · 8. Temporadas · 9. "TikTok made me buy it"

Los números son los vigentes al 17-11-2026; donde Juan los cambió entre videos, vale el más reciente.

## 1. Catálogo (principal)

Descrita en SKILL.md. Variantes:

- **"Sin escalar"** (prefiltro de la app, 2026-10-20): ventas 7 días entre 10 y 120, ventas 30 días entre 120 y 500, stock mínimo 80. Existen porque mucha gente no sabe escalar, tiene malos creativos o mete más productos en vez de escalar: "esos productos que no se escalan son los que tenemos que encontrar".
- **"Mejores del mes"**: productos creados en los últimos 30 días que ya venden.
- **Lo más vendido no sirve para elegir producto**: ahí está lo que ya explotó. Úsalo solo para ver tendencias o para el arbitraje entre países (ruta 6).

## 2. Store Radar: tiendas de dropshipping de otros países

La estrategia que más usa Juan. Lógica: las personas de Latinoamérica tienen las mismas necesidades (dinero, relaciones, amor/salud), así que lo que explota en un país funciona en otro; y como la logística y las monedas impiden vender entre países desde una misma tienda, esa tienda no va a venir a competirte.

**Nunca busques tiendas del mismo país del usuario**: solo encontrarías lo que ya está explotado ahí.

1. `search_stores` con `minActiveAds: 100` (mínimo 50), `minProducts: 60` (mínimo 50), `countryCodes`: todos los de habla hispana menos el del usuario (BO, CL, CO, CR, DO, EC, SV, GT, MX, PA, PY, PE, ES, UY, VE, AR), `sort: "activeAds"`. Muchos productos + muchos anuncios = tienda de dropshipping que factura: nadie mantiene cientos de anuncios que no venden (800 anuncios a ~2 USD diarios son 1.600 USD al día).
2. Por cada tienda interesante, `list_store_running_products`: qué productos está pautando y con cuántos anuncios.
3. Elige productos **que no se hayan visto en el país del usuario**. Ignora los quemados de siempre (correctores de postura, fajas).
4. Busca ese producto en el catálogo del usuario: `semantic_search_products` con la imagen o el nombre, `countryCode` del usuario. Si no hay imagen pública del producto, usa `query` con el título y avisa que es aproximado.
5. Si aparece con pocos proveedores: V, D y O. Si no aparece, es candidato a pedirle a un proveedor o a importar (nivel más avanzado); dilo así.

Señales fuertes:

- Una tienda que lleva más de 30 días pautando el mismo producto, o con decenas de anuncios activos a un solo producto. "Ninguna tienda va a estar corriendo muchos anuncios al tiempo cuando ninguno le está vendiendo."
- La curva de anuncios activos de la tienda va subiendo: está escalando.
- Tienda de **pago anticipado**: si mantiene muchos anuncios, sí o sí está vendiendo; es una validación más fuerte que una de contra entrega.
- Para estimar cuánto gasta: ~2 USD por anuncio activo al día.

Cuando un producto pase, valida en el catálogo del usuario proveedores, stock, ventas y restock antes de dar nada por hecho (paso D normal).

Qué se trae además del producto: la página, la oferta (combos y regalos) y los creativos, adaptados a la jerga y moneda del país.

## 3. Tiendas de marca (Estados Unidos, España, y otras)

Para productos "únicos" que se pueden vender como marca, con más confianza y mejor conversión.

- `search_stores` con `minActiveAds: 100`, `minProducts: 1`, `maxProducts: 30`, `countryCodes: ["US", "GB", "ES", "DE", "FR"]` o abierto (2026-10-20; en septiembre usaba más de 50 anuncios y hasta 15 productos).
- Pista rápida: si los anuncios tienen comentarios en español, los anuncios probablemente también están en español.
- Una marca que funciona tiene pocos productos (2 principales; el resto son upsells, bundles o guías) y muchos anuncios.

Tres condiciones para traer el producto: que esté o exista uno similar en el mercado del usuario, que ahí **se esté vendiendo pero no esté saturado**, y que los creativos estén en español o sean fáciles de replicar (si son difíciles de replicar, la competencia tarda más en llegar).

Ojo con el tiempo: lo que solo existe en Estados Unidos o Europa tarda 2 a 4 meses en llegar y obliga a importar pagando antes de tener el producto. La regla de Juan es vender primero lo que ya está en el catálogo del país; si el producto no está, preséntalo como oportunidad de importación, no como producto para testear esta semana.

Un producto quemado en el país puede seguir sirviendo si la marca lo vende con un embudo muy superior al local (landing de marca contra landings mediocres) y con una oferta copiable. Es la excepción, no la regla: Juan prefiere no entrar a quemados.

## 4. Ads Killer (biblioteca de anuncios)

Para descubrir por nicho o por problema ("caída del cabello", en español, inglés o portugués), o por palabra de ángulo ("antojos").

- `search_ads` con `q`, `countryCodes` = todos menos el del usuario (en su país solo se mira qué ya se pauta, para no usarlo), `minActiveDays: 7`, `maxActiveDays: 50`, `maxStaleDays: 3` (2026-10-20; para temporada, 7 a 30 días activos y visto en los últimos 7), `status: "ACTIVE"`.
- Ignora anunciantes con un solo anuncio: no dicen nada. Varios anuncios corriendo = está vendiendo. `minAdvertiserActiveAds` filtra eso; Juan no da un número, usa 3 como punto de partida.
- También se busca **por imagen** (`semantic_search_ads` con la foto del producto) para ver todos los anuncios de ese producto en el mundo.
- Para estudiar ángulos, quita el filtro de días: los creativos apagados también enseñan qué se probó.
- Del anuncio se va a la tienda (`landingUrl`) y al producto, y de ahí a la ruta 2 paso 4.

## 5. TikTok Shop (Estados Unidos)

Para "joyitas ocultas" y productos para maquilar o importar.

1. `list_tiktok_categories` y `search_tiktok_products` con la categoría (Juan usa mucho salud), `minSold: 300`, `maxSold: 10000` (ya validado, no súper saturado). Los vendedores grandes de TikTok Shop suelen tener además una tienda Shopify con anuncios: búscala, que trae embudo y creativos.
2. Por producto, `find_tiktok_product_in_catalog` con el país del usuario.
3. Si aparece con **pocos proveedores** (2 o 3): candidato; pasa a D y O.
4. Si no aparece: está validado afuera y nadie lo ha traído. Es una oportunidad de importación o maquila, no de dropshipping inmediato. Preséntalo como tal.

## 6. Arbitraje entre países

Para quien vende en un mercado menor (Guatemala, Ecuador, Perú...).

1. Lo más vendido en Colombia: `find_winning_products` o `search_products` ordenado por `totalSoldUnits`, `countryCode: "CO"`.
2. Para cada uno, el mismo producto en el país del usuario (búsqueda por imagen con su `countryCode`) y la suma de mercado allí.
3. Oportunidad: decenas de miles de ventas en Colombia y el producto todavía en etapa de validación en el país del usuario (`mercado.py suma --pais`). El ejemplo de Juan: unas 800 a 900 ventas en Guatemala contra más de 10.000 en Colombia.
4. El precio no se traduce por tipo de cambio: lo que en Colombia se vende a 69.000 COP en Ecuador se vende a 29,99 USD. Mira a cuánto lo venden las tiendas del país.

## 7. España y Europa (Dropi Pro)

Dropi Pro cubre España y Portugal. Los CPA son más caros que en Latinoamérica, así que conviene evitar todavía más lo que todos venden.

- `search_products` con `countryCode: "ES"` y la plataforma Dropi Pro (confirma el nombre con `list_product_filters`), `minTotalSold: 100`, `maxTotalSold: 1000`, `maxRestocks: 3`, `minStock: 100`, creado en los últimos **6** meses, `minSold7d: 50`, `minSold: 50`.
- En Dropi Pro suele haber un solo proveedor, así que la D no se mide ahí. Se mide **en Colombia**: si el producto está quemado en Colombia (decenas de miles de ventas), en España probablemente está privatizado y alguien lo mueve fuerte por catálogo privado. Descártalo.
- Prefiere productos "raros" que ni siquiera existen en Colombia.
- Para encontrar al competidor: del anuncio, a su tienda (trackear tienda en Store Radar), y de ahí a qué otros productos de Dropi Pro está pautando.
- Si el producto casi no tiene anuncios propios, se adapta el anuncio validado de un producto relacionado (ver creativos-y-escalado.md).

## 8. Temporadas

Black Friday y Cyber Monday, Navidad, Halloween, San Valentín, Día de la Madre, etc.

1. `list_season_families` con la temporada y el país: familias que multiplicaron ventas el año pasado (3x, 6x).
2. `search_products` con `familyIds` de las mejores, o con `season` si la temporada está en curso o a menos de 60 días.
3. Aquí cambia una regla: **los productos de temporada reviven cada año aunque estén saturados** (proyectores, cámaras de carro, cintas LED, máscaras LED). Se pueden incluir como productos "de parche" que suman ventas extra, entrando con creativos que no estén corriendo en el país y con la página marcada con la temporada ("oferta válida solo por Black Friday") para generar urgencia.
4. Los nuevos de temporada (creados hace semanas, con ventas en 30 días y 0 a 2 restocks) sí pasan por VDO normal, también cuando aparecen en la ruta principal: se entregan etiquetados como de temporada y con la fecha en que dejan de venderse.
5. En tecnología para Black Friday funciona todo lo que sirva para crear contenido (micrófonos, trípodes) y la mezcla tecnología + accesorio de vehículo.

Recuerda a quién se le vende: un disfraz de niño lo compran los padres, y los creativos deben hablarles a ellos.

Antes de pautar un producto de temporada que se ve espectacular en video (espadas con humo y chispas, luces), confirma con el proveedor que funciona igual.

Diciembre en contra entrega: si el pedido no llega antes del 24, lo devuelven. Las transportadoras se saturan; despacha hasta el 15 de diciembre y retoma en enero, cuando la competencia apaga campañas.

Los productos de temporada se pautan con días de anticipación y caducan: si la fecha ya está encima y el producto no está en la plataforma, no llega.

## 9. "TikTok made me buy it"

Para encontrar productos con demanda viral que todavía venden poco en el país (2026-08-23).

1. En TikTok, busca "TikTok made me buy it" (también "Amazon made me buy it", "Shein made me buy it", "Temu made me buy it") y mira los videos con muchas vistas.
2. La demanda se valida en los comentarios: muchos "¿dónde lo compro?" o "lo necesito" son la señal.
3. Toma una captura del producto y búscalo por imagen en Dropkiller sin país (`semantic_search_products` sin `countryCode`), y luego en el catálogo del país del usuario.
4. Si está en el país con pocos proveedores y pocas ventas, pasa a V, D y O. Si está con muchos proveedores pero pocas ventas, es la excepción de Juan: nadie lo supo comunicar (caso de la cuchara gramera: videos de 56 millones de vistas y solo 2 proveedores en Colombia).

Esta ruta necesita navegar TikTok; si no hay navegador, pídele a la persona los productos o capturas y sigue desde el paso 3. Para buscar por imagen en el MCP hace falta una URL pública de la imagen.
