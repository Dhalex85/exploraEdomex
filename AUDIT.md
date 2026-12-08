# Auditoría — Xala y mejora de diseño

8 de diciembre de 2026.

## Alcance

Siete fotografías horizontales propias: tres de Teotihuacán, tres de Otumba y el nuevo paisaje de Xala. El pie de este último muestra exactamente «Xala». Las dos tomas de las letras, la fotografía vertical, el restaurante y el video están fuera de publicación. Sus maestros se conservan intactos; los derivados de las letras están archivados fuera de public.

El encabezado, la fotografía y el pie con miniaturas y controles ocupan filas distintas. Se conserva el logo transparente original, el fondo grafito, Instrument Serif y Archivo. La secuencia se mezcla al abrir el documento y conserva siete fotos únicas durante la visita.

La mejora reduce la escala del pie, aumenta la visibilidad y el tamaño de las miniaturas, identifica la selección con el ámbar del dron y agrega una etiqueta al botón de encuadre desde 600 px. El logo gana tamaño en escritorio. No se agregan dependencias.

## Entrada

Se conserva la entrada de 3.6 segundos: vuelo de 3200 ms, apertura del marco de 1400 a 3000 ms y asentamiento de la fotografía de 1400 a 3600 ms. El dron mantiene sus colores azul, ámbar y bugambilia. Se conserva omisión inmediata, movimiento reducido y pausa al ocultar el documento. La navegación de teclado sigue siendo inmediata.

## Compilación y catálogo

- npm run build: TypeScript y Vite correctos. JavaScript principal 68.60 KB gzip; CSS 3.06 KB gzip.
- npm run audit:site: siete fotografías, 80 recursos públicos, cero errores y cero módulos o recursos públicos sin uso. Decodificación, formatos, proporciones y hashes del logo y los once maestros propios correctos.
- npm run test:gallery: 361 comprobaciones geométricas y 100 secuencias aleatorias sin duplicados, omisiones ni mutación del catálogo. Casos vacío y de una foto correctos.
- git diff --check correcto.

## Diseño adaptable y controles

En navegador de desarrollo se revisaron 320 × 740, 390 × 844, 600 × 900, 768 × 1024, 1024 × 768, 1440 × 1000, 1920 × 1080 y 844 × 390. Sin desbordamiento horizontal; encabezado, foto y pie mantienen su separación. La etiqueta del encuadre se oculta por debajo de 600 px y los controles conservan sus áreas táctiles. Se inspeccionaron visualmente escritorio, móvil y el nuevo punto de corte de 600 px.

Se comprobó el pie exacto «Xala», la carga del paisaje, siete miniaturas y ausencia de ambas fotos de las letras. Selección directa, anterior/siguiente, pausa/reanudación, encuadre completo, Escape y flechas correctos. El cambio mediante teclado indica data-motion=false. Consola sin errores.

La compilación de producción local también se abrió en navegador: siete fotos correctas, paisaje decodificado, pie «Xala», intro finalizada y encuadre completo correctos; sin desbordamientos ni errores de consola. El orden observado difiere entre las cargas de desarrollo y producción.

Capturas actuales: portfolio/refinement-xala/escritorio.jpg y movil.jpg dentro de las visualizaciones de este chat.

## Límites y publicación

No se probaron dispositivos físicos, gestos en hardware, Lighthouse ni Core Web Vitals. Movimiento reducido se conserva y revisa en código; no se certifica una tasa de fotogramas.

El propietario solicitó commit y push después de la validación. El despliegue remoto de Vercel se verifica por separado.
