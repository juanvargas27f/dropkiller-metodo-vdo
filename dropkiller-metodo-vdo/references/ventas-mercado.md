# Ventas reales del mercado (paso D)

El número que decide la etapa de un producto es la suma de ventas totales de **todos los proveedores que tienen ese producto** en el país y la plataforma, no las ventas del listado que encontraste. Este archivo explica cómo sacarla bien.

## Por qué no basta una sola búsqueda

Medido sobre productos reales en Dropi Colombia:

| Producto | Ventas del listado | Solo por imagen | Suma real | Proveedores |
|---|---|---|---|---|
| Ahorrador de energía | 1.832 | ~38.900 | 81.155 | 25 |
| Renovia 15 en 1 | 154 | ~1.955 | 5.032 | 4 |

- **La búsqueda por imagen** (`semantic_search_products`) solo devuelve listados activos con al menos una venta en 30 días. Se pierde los listados "dormidos" (en el ahorrador, uno solo tenía 30.915 ventas) y los que usan otra foto.
- **La búsqueda por imagen con `status: "INACTIVE"`** devuelve productos sin relación. No la uses.
- **La búsqueda por texto** (`q`) exige coincidencia muy literal: "ahorrador energia" devolvió 3 de más de 40. Sirve solo con una palabra muy distintiva (una marca).
- **`competition.providersCount`** es una pista, no una cuenta: el mismo producto marcó 10, 7 y 22 según la fila.

Ninguna búsqueda sola es completa. La **familia** del producto (`familyId`) agrupa listados del mismo tipo sin importar foto, estado ni ventas recientes, pero tiene dos límites: es más amplia que el producto (la del ahorrador trae también inversores y calentadores de carro; las de salud y belleza tienen 200 a 400 listados) y el mismo producto suele estar repartido en varias familias (dos listados con la misma foto aparecieron en familias distintas; un mismo suplemento, en cuatro). Por eso se combinan tres fuentes y se filtra por nombre.

## Procedimiento

Para cada candidato tienes `familyId`, `imageUrl`, `name`, `externalId`.

**0. ¿La foto sirve?** Si el candidato salió con `FOTO-GENERICA?` o `PRECIO$1` en el triage, su imagen es una plantilla del proveedor y la búsqueda por imagen devolverá productos sin relación. Empieza por el paso 2 con `q` = la palabra más distintiva del nombre, toma de ahí la foto real de otro proveedor del mismo producto, y haz el paso 1 con esa foto. Si no hay ni foto ni nombre utilizables, el producto no es evaluable: dilo y pasa al siguiente.

**1. Búsqueda por imagen.** `semantic_search_products` con `imageUrl`, `countryCode`, `mode: "compact"`, `includeSuspected: true`, `limit: 80`. Con ese límite la respuesta casi siempre se guarda en un archivo, que es lo que quieres: el script lee esos archivos tal cual. Córrele `scripts/mercado.py tabla --sin-ordenar ARCHIVO` (conserva el orden de parecido: las primeras filas son las más similares) y anota:

- los nombres con que aparece el producto (para armar el patrón),
- la marca o palabra distintiva, si existe,
- los `id` (UUID) de las filas que sí son el producto.

La respuesta compacta no trae `familyId`. Si vas a necesitar las familias (nombre genérico, paso 2), pídelas con una llamada: `search_products` con `ids: [esos UUID]` y lee el `familyId` de cada fila; suelen salir 2 a 4 familias distintas.

**2. Listados dormidos.** Elige según el nombre:

- **Con marca o palabra distintiva** ("renovia", "amua", "pulmofloz"): `search_products` con `q` = esa palabra, `countryCode`, `platformType`, `minTotalSold: 1`, sin `status`, `sort: "totalSoldUnits"`, `order: "desc"`, `limit: 60`. Es lo más barato y lo más completo: encuentra proveedores que no están en ninguna de las familias esperadas.
- **Con nombre genérico** ("ahorrador de energía", "pulsera trébol"): lo mismo pero con `familyIds: [todas las del paso 1]` en vez de `q`. La búsqueda por texto no sirve aquí: es muy literal ("ahorrador energia" devolvió 3 de más de 40).

Sin `status`, para que entren activos e inactivos.

Que la respuesta vaya a archivo o llegue en línea depende de su tamaño, no del `limit`: una búsqueda por marca con 3 u 8 resultados llega en línea, y una familia de 25 filas también (y ocupa ~48 KB). Lo que va a archivo no lo leas tú: pásalo al script. Lo que llega en línea y es corto, súmalo a la vista junto con el resultado del script, o guárdalo como JSON y pásalo como un archivo más. Para evitar que una familia grande te llene el contexto, pídela siempre con `limit: 80`.

Si lanzaste llamadas de varios candidatos a la vez, los archivos no salen en orden. Identifica cada uno con `grep -l '"externalId":"ID_DEL_CANDIDATO"' ARCHIVOS` y cópialos con nombres legibles. Es más simple hacer el paso D de un candidato a la vez.

**3. Sumar.**

```bash
python3 scripts/mercado.py suma \
  --patron 'ahorr\w* .*(energ|enegi|electri)|ahorro de energ|power (factor|saver)' \
  --excluir 'gasolina|combustible' \
  --semilla 2265294 \
  imagen.json dormidos_p1.json
```

- `--patron`: expresión regular sobre el nombre en minúsculas y sin tildes. Escríbela a partir de los nombres reales que viste, con errores de escritura ("enegia") y variantes ("15 en 1" / "15 in 1").
- `--excluir`: nombres parecidos que son otro producto.
- `--semilla`: `externalId` del candidato. Los listados con su misma foto entran y se suman aparte como "mismo listado". Si esa foto aparece en listados con otro nombre, el script avisa `FOTO GENERICA` y deja de sumar por foto: en una prueba, una plantilla de proveedor habría sumado 16.846 ventas de otro producto.
- `--max-proveedores`: 6 por defecto (Colombia). `--top N`: cuántos "no coinciden" mostrar. `--json`: salida estructurada.

El script quita espejos (el mismo listado aparece en Dropi, Droplatam, Winpy y Seventy Block con la misma `physicalKey`), cuenta proveedores por nombre y devuelve la etapa. 

**4. Revisar las dos listas.** El patrón decide el resultado y es fácil equivocarse en ambos sentidos:

- Demasiado amplio: `medicube|pdrn` sumó toda la línea de la marca (33.485) cuando la crema llevaba 2.068; `pulmo` coló "limón pulmonar"; `capsul` coló un colágeno en cápsulas.
- Demasiado estrecho: deja fuera el mismo producto con nombre genérico ("gotas", "kit", "ab").

Lee "coinciden" entera y quita lo que no sea el producto. Otro producto de la misma marca (el sérum cuando evalúas la crema) es otro producto. Packs x2 o x3 y otros tamaños del mismo sí cuentan; repórtalos con desglose cuando pesen en el total. Un listado de nombre genérico y foto genérica que no puedes verificar no se suma: da el número como piso y menciona el techo si lo incluyeras. Lee "no coinciden" buscando la misma foto o nombres genéricos con muchas ventas. Si un listado dudoso cambia la etapa, mira su imagen antes de decidir.

**5. ¿Hace falta paginar?** Si el script avisa que faltan listados, te dice cuántos y cuánto pueden sumar como máximo. Trae otra página solo si piso y techo caen en etapas distintas. Con familias de 300 listados, paginar todo cuesta 5 a 7 llamadas por candidato y casi nunca cambia el veredicto.

Si el filtro por plataforma deja fuera listados que solo existen en otra, repite el paso 2 sin `platformType` cuando la persona quiera el mercado completo del país.

## Cómo leer el resultado

- `ventas_mismo_producto`: el número que decide la etapa.
- `ventas_mismo_listado_misma_foto`: listados con la misma foto que el candidato. Es el mínimo seguro, salvo que el script marque `foto_generica`.
- `foto_generica`: la foto del candidato es una plantilla; el conteo por foto se anuló.
- `ventas_sin_sospechosos`: la suma quitando listados marcados como ajuste de stock. Si la etapa cambia según se incluyan o no, repórtalo como dudoso.
- `ventas_listados_sin_venta_30d`: ventas históricas de listados que ya no se mueven. Mucho aquí con poco reciente = el producto ya pasó su pico.
- `ventas_30d` / `ventas_7d`: tracción actual del mercado completo.
- `proveedores` y `pasa_demanda`: la D del método.

Un patrón demasiado amplio infla la suma; uno demasiado estrecho la esconde. En la duda, reporta los dos números (mismo listado y mismo producto) y explica qué incluye cada uno.

## Costo

En la prueba, D costó 1,9 llamadas por candidato en promedio: la mayoría se descarta con la sola búsqueda por imagen, y solo los que sobreviven necesitan la segunda. Aplícalo a los que ya pasaron V y el primer descarte.
