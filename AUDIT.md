# Auditoría — galería grafito de dron, 7 de diciembre de 2026

## Alcance final

Una sola presentación oscura en la raíz. Cinco fotografías aéreas propias: Teotihuacán, Villa Cristo Rey y tres tomas de Otumba. Sin fotos separadas en tarjetas, regiones, colecciones, video, restaurante, bloques promocionales, menú o pie de página visible.

El video se trasladó fuera de public a assets-src/audiovisual/otumba, comprobando SHA-256 antes y después de cada traslado. El restaurante conserva su maestro y su entrada de catálogo con published false. Ningún archivo original de fotografía ni el logo se modificó.

La nueva fotografía letrasedicion-1.jpg se copió sin cambios; los hashes del archivo suministrado y el maestro coinciden. Su pie, Villa Cristo Rey, deriva de las letras visibles, sin asignar municipio ni información histórica.

## Imágenes

`npm run audit:site`: cinco fotografías, 50 recursos públicos, cero errores, cero módulos sin uso y cero archivos públicos sin uso. Validación de formatos AVIF/WebP, dimensiones, proporciones, archivos decodificables y hashes del logo y los seis maestros propios, incluido el restaurante desactivado.

Cuarenta variantes responsivas de las cinco fotografías activas. Solo se prioriza la imagen actual y se anticipa la siguiente. La imagen utiliza contain con escala y alineación calculadas para la vista inmersiva; el encuadre completo vuelve a escala 1 con transición suave. No hay estiramiento de imágenes ni alteración de color. Los derivados del restaurante no se publican; no se descarga ningún video.

## Presentación y controles

Comprobados en navegador de desarrollo y producción local: avance automático, pausa, navegación anterior/siguiente, recorrido circular, teclas izquierda/derecha, vista de foto completa y salida con Escape. El cambio automático se observó recorriendo las fotos reales. La intervención manual pausa el avance; el usuario puede reanudarlo conservando el tiempo restante. Se comprobó que la línea de progreso se detiene y continúa, y que la siguiente foto llega sin reiniciar los ocho segundos.

Se espera a que cargue y se decodifique la fotografía solicitada antes de mostrarla para evitar un cambio a una imagen vacía. Temporizadores y listeners se limpian al desmontar. El temporizador no corre cuando el documento está oculto. La preferencia reduced-motion evita avance automático y transiciones. Navegación de teclado inmediata. Los gestos tienen alternativas de botones y teclado.

Fundido direccional, desplazamiento del 1% y escala 1.025 a 1 durante 800 ms, únicamente sobre transform y opacity. Las capas salientes continúan sin reiniciarse al navegar rápidamente; la transición final libera las anteriores. El zoom entre encuadres también utiliza transform. Ninguna biblioteca de animación añadida. La ubicación y el contador de fotos son el único texto visible junto al logo y los controles. El contador visual se omite en móvil. Fondo grafito #1B1D20, nunca negro puro. La imagen anterior se mantiene opaca bajo la nueva para evitar caídas de luminosidad.

## Adaptabilidad y accesibilidad

Revisión de viewport móvil estrecho, móvil, tablet, escritorio y orientación horizontal; sin desbordamiento de la galería. La vista completa conserva el encuadre original. Controles táctiles de al menos 44 × 44 px, foco visible, etiquetas accesibles, salto al contenido, heading semántico no visual y anuncios de cambio manual. La reproducción automática no emite anuncios continuos al lector de pantalla.

La galería se comprobó a 320 × 740, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 1000, 1920 × 1080 y 844 × 390. Capturas finales de esta iteración en portfolio/motion-polish dentro del directorio de visualizaciones de este chat.

## Compilación y rendimiento

`npm run build`: TypeScript estricto y compilación Vite correctos. JavaScript principal: 66.49 KB gzip; CSS: 2.08 KB gzip. `npm run test:gallery`: 289 comprobaciones correctas de cobertura, límites del punto de enfoque y encuadre completo en distintas relaciones de aspecto. `npm audit`: cero vulnerabilidades. Recursos locales, AVIF/WebP responsivos y ninguna dependencia añadida. Consola sin errores en las vistas revisadas. `git diff --check` correcto.

## Límites y publicación

No se probaron dispositivos físicos, gestos táctiles en hardware, Lighthouse ni Core Web Vitals. Los gestos y el comportamiento con movimiento reducido se revisaron en código; se comprobaron sus alternativas de control. No se certifica conformidad WCAG ni una tasa de fotogramas.

El enlace opcional de contrataciones no se muestra mientras no exista un canal público suministrado por el propietario. No hay enlaces ficticios ni avisos de configuración en la interfaz. La configuración Vercel sigue preparada; el despliegue remoto no forma parte de las comprobaciones locales. La transformación y sus animaciones están preparadas para commit y push, solicitados por el propietario tras esta validación.
