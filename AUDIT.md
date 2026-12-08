# Auditoría — navegación separada, siete fotos y dron a color

7 de diciembre de 2026.

## Alcance

El encabezado, la fotografía y el pie con miniaturas y controles ocupan filas distintas. No hay logo, texto o controles superpuestos a la imagen ni velos que oscurezcan las fotografías. Se conserva el fondo grafito y el logo transparente original.

Siete fotografías horizontales propias: tres de Teotihuacán, Villa Cristo Rey y tres de Otumba. La toma vertical DJI 0077 tiene published false. Su maestro permanece intacto y sus diez derivados se trasladaron fuera de public a assets-src/archivo-web/teotihuacan-globos-sol. El restaurante y el video continúan fuera de publicación.

La secuencia se mezcla mediante Fisher–Yates al abrir el documento. Cada foto aparece una vez por recorrido; las miniaturas y la navegación circular permanecen estables durante la visita. Recargar genera otro orden.

## Entrada

La entrada completa dura 3.6 segundos: vuelo de 3200 ms, apertura del marco de 1400 a 3000 ms y asentamiento de la fotografía de 1400 a 3600 ms. Dron azul con acentos ámbar y bugambilia; el logo oficial no se modifica. Animación mediante transform y opacity, sin librerías nuevas ni actualizaciones de React por fotograma.

En navegador se observaron los nuevos colores y se leyeron las duraciones efectivas de CSS. El estado flying mantiene pausada la presentación hasta terminar. Se conserva omisión inmediata, foco en la foto, movimiento reducido y pausa al ocultar el documento.

## Validación

- npm run build: TypeScript y Vite correctos. JavaScript principal 68.56 KB gzip; CSS 2.98 KB gzip.
- npm run audit:site: siete fotografías, 80 recursos públicos, cero errores, cero módulos o archivos públicos sin uso. Formatos, decodificación, proporciones y hashes del logo y los nueve maestros propios intactos.
- npm run test:gallery: 361 comprobaciones geométricas y 100 secuencias aleatorias, sin fotos omitidas, repetidas ni mutación del catálogo. Casos vacío y de una foto correctos.
- Navegador de desarrollo: siete fotos decodificadas, miniaturas, teclado, recorrido circular y vista completa. Se verificó que la secuencia cambiara al recargar y mantuviera siete elementos únicos.
- 320 × 740, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 1000, 1920 × 1080 y 844 × 390: sin desbordamientos; en todos, el encabezado termina antes de la imagen y los controles empiezan después de ella. La vertical no aparece en ninguna vista.
- Producción local abierta en navegador: intro finalizada, siete miniaturas, ausencia de la vertical, separación geométrica de las filas, navegación circular y foto completa correctas. Consola sin errores.
- git diff --check correcto. Capturas en portfolio/separated-gallery dentro de las visualizaciones de este chat.

## Límites y publicación

No se probaron dispositivos físicos, gestos en hardware, Lighthouse ni Core Web Vitals. Movimiento reducido se verifica en código; no se certifica una tasa de fotogramas. El contacto sigue oculto hasta disponer de un canal real proporcionado por el propietario.

El propietario solicitó commit y push de esta iteración después de la validación. El despliegue remoto de Vercel se verifica por separado.
