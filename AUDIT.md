# Auditoría — Xala y mejora de diseño

8 de diciembre de 2026.

## Alcance

Ocho fotografías horizontales propias: cuatro de Teotihuacán, tres de Otumba y el nuevo paisaje de Xala. El pie de este último muestra exactamente «Xala». Las dos tomas de las letras, la fotografía vertical, el restaurante y el video están fuera de publicación. Sus maestros se conservan intactos; los derivados de las letras están archivados fuera de public.

El encabezado, la fotografía y el pie con miniaturas y controles ocupan filas distintas. Se conserva el logo transparente original, el fondo grafito, Instrument Serif y Archivo. La secuencia se mezcla al abrir el documento y conserva ocho fotos únicas durante la visita.

La mejora reduce la escala del pie, aumenta la visibilidad y el tamaño de las miniaturas, identifica la selección con el ámbar del dron y agrega una etiqueta al botón de encuadre desde 600 px. El logo gana tamaño en escritorio. No se agregan dependencias.

## Entrada

Se conserva la entrada de 3.6 segundos: vuelo de 3200 ms, apertura del marco de 1400 a 3000 ms y asentamiento de la fotografía de 1400 a 3600 ms. El dron mantiene sus colores azul, ámbar y bugambilia. Se conserva omisión inmediata, movimiento reducido y pausa al ocultar el documento. La navegación de teclado sigue siendo inmediata.

## Compilación y catálogo

- npm run build: TypeScript y Vite correctos. JavaScript principal 68.77 KB gzip; CSS 3.06 KB gzip.
- npm run audit:site: ocho fotografías, 90 recursos públicos, cero errores y cero módulos o recursos públicos sin uso. Decodificación, formatos, proporciones y hashes del logo y los trece maestros propios correctos.
- npm run test:gallery: 361 comprobaciones geométricas y 100 secuencias aleatorias sin duplicados, omisiones ni mutación del catálogo. Casos vacío y de una foto correctos.
- git diff --check correcto.

## Diseño adaptable y controles

En navegador de desarrollo se revisaron 320 × 740, 390 × 844, 600 × 900, 768 × 1024, 1024 × 768, 1440 × 1000, 1920 × 1080 y 844 × 390. Sin desbordamiento horizontal; encabezado, foto y pie mantienen su separación. La etiqueta del encuadre se oculta por debajo de 600 px y los controles conservan sus áreas táctiles. Se inspeccionaron visualmente escritorio, móvil y el nuevo punto de corte de 600 px.

Se comprobó el pie exacto «Xala», la carga del paisaje, ocho miniaturas y ausencia de ambas fotos de las letras. Selección directa, anterior/siguiente, pausa/reanudación, encuadre completo, Escape y flechas correctos. El cambio mediante teclado indica data-motion=false. Consola sin errores.

La compilación de producción local también se abrió en navegador: ocho fotos correctas, paisaje decodificado, pie «Xala», intro finalizada y encuadre completo correctos; sin desbordamientos ni errores de consola. El orden observado difiere entre las cargas de desarrollo y producción.

Capturas actuales: portfolio/refinement-xala/escritorio.jpg y movil.jpg dentro de las visualizaciones de este chat.

## Límites y publicación

No se probaron dispositivos físicos, gestos en hardware, Lighthouse ni Core Web Vitals. Movimiento reducido se conserva y revisa en código; no se certifica una tasa de fotogramas.

El propietario solicitó commit y push después de la validación. El despliegue remoto de Vercel se verifica por separado.

## Nueva panorámica DJI 0039

Se agregó DJI_20261206065419_0039_D.jpg con el pie «Teotihuacán». El maestro se copió sin cambios a assets-src/teotihuacan-propias/globos-piramide-0039.jpg: SHA-256 546ffe480a0219e41edd6d17295b2e60bf44375f45a80519dd72c6d440ac6ee1, idéntico al archivo recibido. Se generaron diez derivados AVIF/WebP de 320 a 2560 px. El orden sigue siendo aleatorio.

Compilación, auditoría de ocho fotos y 90 recursos, 361 comprobaciones geométricas y 100 secuencias aleatorias correctas. En esta incorporación se verificaron la foto decodificada, el pie, las ocho miniaturas, el encuadre completo y la ausencia de desbordamientos en el viewport de escritorio y en 390 × 844. Consola sin errores. Captura: portfolio/nueva-0039/galeria.jpg dentro de las visualizaciones del chat. No se cambió el diseño.

## Sustitución del paisaje de Xala

La versión nueva recibida con el mismo nombre externo sustituye al paisaje anterior. Maestro intacto en assets-src/xala-propias/paisaje-0022-actualizado.jpg, SHA-256 c30ad18736e3de5efa3e910109582ddecedbdfe1bc755085b7981324eaa62378, idéntico al archivo recibido. El maestro previo permanece intacto y sus derivados están archivados en assets-src/archivo-web/xala-paisaje-anterior. Las nuevas rutas xala-paisaje-actualizado evitan reutilizar la versión anterior en caché. El pie sigue siendo «Xala» y hay ocho fotos activas.

Compilación, auditoría (ocho fotos, 90 recursos, trece maestros protegidos), 361 comprobaciones geométricas y 100 secuencias aleatorias correctas. En navegador se verificaron la nueva ruta de imagen, decodificación, pie y encuadre completo. Consola sin errores. Captura en portfolio/xala-reemplazo/galeria.jpg dentro de las visualizaciones del chat.
