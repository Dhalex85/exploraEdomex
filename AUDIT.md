# Auditoría — galería inmersiva y entrada de dron

7 de diciembre de 2026.

## Fotografías y alcance

Ocho fotografías aéreas propias: cuatro de Teotihuacán, Villa Cristo Rey y tres de Otumba. Se incorporaron las tomas DJI 0049, 0045 y 0077; esta última es vertical. edit1 ya estaba incorporada y conserva su único registro. El archivo DJI 0049 adjunto dos veces se incorpora una sola vez.

Los tres nuevos maestros se copiaron sin modificar. Sus SHA-256 se compararon con los archivos de Downloads y se añadieron a la auditoría de integridad. Se mantienen los nueve maestros propios, incluido el restaurante desactivado, y el logo oficial. No se generan ni retocan fotografías. El video sigue archivado fuera de public.

`npm run audit:site`: ocho fotografías, 90 recursos públicos, cero errores y cero recursos o módulos sin uso. Se comprueban hashes, formatos, dimensiones, proporciones y decodificación. Ochenta variantes AVIF/WebP de 320, 640, 1200, 1920 y 2560 px. Las miniaturas utilizan las variantes menores; la imagen principal selecciona su tamaño según relación de aspecto y viewport.

## Presentación y entrada

Galería de borde a borde, ubicación editorial y navegación mediante miniaturas. Fondo grafito, logo transparente original y velos discretos para legibilidad. Sin secciones, destinos o textos promocionales nuevos.

La entrada se compone de un dron vectorial decorativo con hélices, despegue de 2000 ms, apertura del marco entre 800 y 2000 ms y asentamiento de la foto entre 800 y 2400 ms. El logo y los controles permanecen estáticos. La foto se revela cuando está decodificada; el temporizador de reproducción espera a que termine la entrada. Las capas de la intro se desmontan al acabar.

Se comprobó el relevo con capturas de 20 fotogramas de la secuencia, incluyendo el estado pausado del reloj durante el vuelo y su reanudación posterior. Omitir intro funciona con ratón y teclado y devuelve el foco a la fotografía. Una flecha pulsada desde el contenedor principal también omite la entrada y navega inmediatamente. La entrada se omite con movimiento reducido o al ocultar el documento; esta preferencia se revisó en código. No se repite al cambiar de fotografía ni al volver mediante rutas; recargar el documento permite verla otra vez. Hay temporizadores de salida para fallos de carga o eventos de animación suprimidos.

## Controles y encuadres

Comprobadas las ocho imágenes en desarrollo, selección directa por miniaturas, navegación circular, teclas, cambios rápidos entre fotografías verticales y horizontales, pausa y reanudación, vista completa y Escape. Se conserva el encuadre de cada capa saliente durante el fundido. La fotografía vertical abre completa. El modo completo reserva espacio para que encabezado y controles no tapen la fotografía.

`npm run test:gallery`: 361 comprobaciones de cobertura, punto de enfoque, proporciones y límites del encuadre completo alrededor del encabezado y controles. Transiciones mediante transform y opacity, sin actualizaciones de React por fotograma y sin dependencias nuevas.

## Navegador y adaptabilidad

Revisados 320 × 740, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 1000, 1920 × 1080 y 844 × 390. Sin desbordamiento de la página ni colisión entre pie, miniaturas y controles. También se comprobó el encabezado durante la intro a 320 px. Miniaturas de al menos 44 × 44 px y desplazamiento horizontal contenido; la seleccionada se mantiene visible.

La compilación de producción local se abrió en navegador: entrada completada, avance automático observado, selección de la toma vertical, recorrido circular y consola sin errores. Las capturas finales están en portfolio/immersive-eight dentro de las visualizaciones de este chat: escritorio, móvil, vertical, despegue y revelado.

## Compilación y límites

`npm run build`: TypeScript y Vite correctos. JavaScript principal: 68.56 KB gzip; CSS: 3.00 KB gzip. `git diff --check` correcto.

No se probaron dispositivos físicos, gestos en hardware, Lighthouse ni Core Web Vitals. No se certifica una tasa de fotogramas. Se mantiene el canal de contrataciones oculto mientras no exista un contacto real suministrado por el propietario.

El propietario revisó y aprobó esta iteración para publicación mediante commit y push a main. El despliegue remoto de Vercel no se ha verificado; las comprobaciones descritas corresponden a desarrollo y producción local.
