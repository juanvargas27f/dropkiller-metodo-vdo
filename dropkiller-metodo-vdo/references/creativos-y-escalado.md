# Creativos, ángulos y escalado

Lo que Juan enseña sobre qué hacer con un producto que ya pasó VDO. Úsalo cuando pidan creativos, ángulos, o cómo escalar.

## Encontrar creativos validados

Un anuncio está validado cuando lleva **más de 7 días activo** y se vio activo en los últimos días: nadie mantiene gastando un anuncio que no vende. Más días activos y más duplicados (`collationCount`) = mejor.

Tres condiciones para traer un creativo:

1. Que esté funcionando (días activos, duplicados, anunciante con muchos anuncios). Un anuncio con 6 meses activo y 7 duplicados es "súper ganador".
2. **Que no esté corriendo en el país del usuario.** Si 20 personas ya usan ese creativo ahí, no funciona o sale carísimo. Primero mira qué anuncios hay en el país (`search_ads` con `countryCodes: [país]`) para saber cuáles **no** usar; luego busca en los demás.
3. **Quitarle la metadata**: Meta y TikTok le dan menos alcance a un archivo repetido. La descarga desde Dropkiller ya sale sin metadata.

Después se adapta: idioma, jerga, moneda y el producto exacto. Un anuncio de otro país que lleva más de 4 días activo ya vale la pena replicarlo; un embudo completo se copia cuando lleva más de 8 a 10 días.

Dónde buscar, en orden:

- `search_ads` con el nombre del producto o el problema que resuelve, países sin el del usuario, `minActiveDays: 7`, `maxStaleDays: 7`, `sort: "duration"` o `"winner"`.
- `search_stores_by_image` con la imagen del producto → tiendas que lo pautan. Quédate con las de muchos anuncios (decenas o cientos), y en cada una `list_store_running_products` para ver cuántos anuncios tiene ese producto y hace cuánto. Sumando tiendas se juntan fácilmente más de 200 anuncios validados de un mismo producto.
- `get_ad_transcripts` y `get_ad_hooks` para sacar el guion, el gancho de los primeros 3 segundos y el ángulo.

Si el producto casi no tiene anuncios: toma un anuncio validado de un **producto relacionado** (misma categoría, mismo problema) y reemplaza el producto por el del usuario.

Puede que lo que venda no sea el creativo sino la página o la oferta. Mira el embudo completo (anuncio, landing, oferta, combos y regalos) antes de decidir qué copiar.

## Ángulos

- "El producto ganador no existe; vos hacés ganador el producto": un ángulo que nadie usa en el país puede abrir un producto.
- Un ángulo no es cambiar los primeros 3 segundos: es hablarle a otro comprador (el mismo magnesio se vende para estrés, para rendimiento deportivo o para enfoque).
- Método: lista los ángulos que se usan en el país del usuario, lista los que se usan en el resto del mundo, y propón los que existen afuera y no adentro.
- Al testear, probar unos **5 ángulos distintos**. Es normal que uno venda y cuatro no.

## Con qué anuncios empezar

No se empieza con el anuncio de oferta ("paga 1 lleva 2"): el público todavía no conoce el producto. Primero van anuncios de **nivel de conciencia bajo** (historias, el problema, contenido nativo); después los que comparan y resuelven objeciones; al final la oferta directa. Una tienda que solo tiene anuncios fríos le calienta la audiencia a otro.

Mezcla recomendada: mitad video, mitad imagen. Los estáticos son lo más barato y rápido de testear. Para empezar a testear, unos 15 creativos; la meta por producto es tener 50 a 100, y que la cantidad venga de formatos distintos, no de variaciones del mismo video.

## Embudo

Los anunciantes se cuentan por embudo. Si la competencia pauta a WhatsApp, entra por tienda o landing; si pauta a tienda, entra por WhatsApp. Con pocos en ambos (por ejemplo 4 y 1) se puede entrar por los dos.

## CPA y escalado

- **Testeo** (2026-07-28): campaña ABO, un anuncio por conjunto, unos 30.000 COP por conjunto. Se decide cuando cada anuncio gastó ~2 veces el CPA objetivo. Un anuncio que no vende se deja 1 a 5 días como máximo. Si el CPC pasa de 1.000 COP tras ~9.000 gastados, se apaga; por debajo de 700 a 800, se deja correr. Un test de producto cuesta unos 30 USD.
- CPA máximo: **20% del precio de venta** (producto a 100.000 → máximo 20.000).
- Solo se escala con el CPA **por debajo del 10%**. Entre 15% y 20%, antes de escalar hay que encontrar el cuello de botella (CPM, CTR, velocidad de la página, tasa de conversión).
- Escalar = más presupuesto **y** más formatos distintos (VSL, informativo, animado, testimonio, médico), no 40 variaciones del mismo video, que compiten entre sí y encarecen todo. Con el CPA bajo el 10 %, se iteran audiencias, no el creativo.
- Estructura de escalado vigente (2026-11-13): una campaña CBO con un conjunto por video.
- Antes de subir presupuesto, ten anuncios activos en las tres etapas (fríos, de comparación y de oferta).
- Presupuesto: si funciona, subir ~20% cada 24 horas; si no, bajar y observar. (En julio decía no tocar presupuestos; vale lo de noviembre.)

## Costeo de referencia

Los videos no dan una fórmula de costeo, y no hay que inventarla: el costeo final es con la calculadora del usuario. Sí dan referencias para saber si un precio tiene sentido:

- Precio de venta de unas **3 veces el costo** del proveedor: 30.000 → 90.000 a 100.000 COP. La diferencia (~70.000) paga envío, publicidad y devoluciones, y deja unos 20.000 a 30.000 netos por unidad. En moda, 25.000 → 89.900 a 99.900.
- Devoluciones: 14 % normal, 20 % frecuente, hasta 30 % en moda. Un pedido con 20 a 25 días en tránsito es devolución casi segura.
- Escalera de precios por cantidad que usa en sus páginas: 79.900 (1) / 139.900 (2) / 159.900 (3) COP.

Si el precio de venta que se ve en el país no llega a ~3 veces el costo del proveedor abierto, dilo en la entrega: el margen va a ser apretado.

## Portafolio y volumen

- En catálogo público no se depende de un producto: tarde o temprano llega competencia. La meta es un catálogo vivo de varios productos sosteniendo la operación.
- Testear muchos productos solo tiene sentido con buena tasa de acierto. El método VDO existe para subirla (Juan reporta pasar de ~30% a ~70%).
- Money loves speed: un producto bien filtrado y pautado mañana vale más que uno perfecto en dos semanas.
