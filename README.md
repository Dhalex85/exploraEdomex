# EXPLORA EDOMEX

Portafolio de fotografía aérea en React, TypeScript y Vite. Una sola presentación oscura a pantalla de navegador: ocho fotografías propias de dron, sin menús, bloques de texto, video ni fotografía del restaurante.

## Desarrollo

- `npm ci`: instalar dependencias fijadas.
- `npm run dev`: revisión local.
- `npm run prepare:images`: generar catálogo y versiones web.
- `npm run build`: preparar imágenes, comprobar tipos y compilar a dist.
- `npm run preview`: revisar la compilación de producción.
- `npm run audit:site`: validar imágenes, metadatos, archivos e integridad de los maestros.
- `npm run test:gallery`: verificar cobertura, proporciones y encuadre en 361 comprobaciones geométricas.

## Fotografías

`content/photographs.json` es la fuente del catálogo. Cada entrada contiene id, master, location, alt, order, featured y campos opcionales title, collection y date. `published: false` excluye una entrada del catálogo publicado sin eliminar su maestro. La fotografía del restaurante está desactivada así.

Los maestros de Teotihuacán, Villa Cristo Rey y Otumba permanecen intactos en assets-src. Las tres tomas DJI nuevas se conservan en assets-src/teotihuacan-propias; edit1 ya formaba parte del catálogo y no se duplica. El script genera WebP/AVIF de 320, 640, 1200, 1920 y hasta 2560 px sin ampliar los originales ni cambiar su color. Escribe src/data/generated/photographs.json y conserva su caché en .cache. El orden del catálogo establece la secuencia; featured selecciona la imagen social. No editar manualmente el archivo generado.

La imagen utiliza contain y una transformación calculada para llenar el marco en la vista inmersiva. El botón de ampliar o tocar la imagen interpola suavemente hasta el encuadre completo, sin alterar los archivos ni sus proporciones. El logo oficial permanece transparente y sin cambios; se sirve su derivado ligero.

La nueva foto de las letras se conserva como assets-src/villa-cristo-rey-letras.jpg. Su pie es «Villa Cristo Rey», tomado del texto visible, sin inferir municipio, fecha o historia.

## Comportamiento de la galería

Fotografía de borde a borde con logo y controles superpuestos. Una tira de ocho miniaturas permite elegir una toma directamente, sin menús ni separar el portafolio por destinos. La fotografía vertical abre completa y el encuadre completo reserva espacio para el encabezado y los controles.

Entrada de dron: hélices y despegue (0–2000 ms), apertura del marco (800–2000 ms) y asentamiento de la foto (800–2400 ms). Se espera a la imagen decodificada antes del revelado. Se ejecuta una vez por carga del documento, no al cambiar de foto ni al regresar desde otra ruta. Recargar permite verla de nuevo. Cualquier control o tecla de navegación la omite; el botón Omitir intro pasa el foco a la fotografía. Con movimiento reducido se omite, y el avance automático empieza al terminar la entrada. Sin librerías nuevas.

- Cambio automático cada ocho segundos, después de que la imagen esté cargada.
- Fundido direccional de 800 ms con desplazamiento del 1% y escala de 1.025 a 1. Las capas conservan sus claves durante interrupciones; la anterior permanece opaca debajo y las capas transitorias se retiran al terminar. Se espera la decodificación de la imagen entrante.
- La navegación manual, las teclas y la inspección de una foto pausan la reproducción automática.
- Flechas del teclado y botones recorren las ocho fotos circularmente. Escape recupera la vista inmersiva.
- Gestos táctiles con alternativas de botones y teclado.
- Pausa y reanudación explícitas conservando el tiempo restante. Al ocultar la página se detienen el temporizador y la línea de progreso; no hay actualizaciones de React por fotograma.
- Movimiento reducido desactiva transiciones y reproducción automática. La navegación de teclado es inmediata.
- No hay scroll forzado, fotos separadas, tarjetas, secciones promocionales ni imágenes inventadas.

## Material retirado temporalmente

El restaurante conserva su maestro en assets-src y su entrada desactivada. Sus derivados públicos se retiraron y se regenerarán si vuelve a publicarse.

Los MP4, póster y notas del video de Otumba están archivados en assets-src/audiovisual/otumba, fuera de la publicación web. Se trasladaron verificando que sus bytes no cambiaran. El original de video externo al repositorio no se tocó. La galería no incorpora reproductores ni descarga videos.

## Dirección visual

Grafito #1B1D20 y un lienzo ligeramente más profundo #16181B; nunca negro puro como fondo principal. Pies editoriales en Instrument Serif en escritorio y Archivo en móvil, contador discreto de fotografías y controles táctiles mínimos. Sin menús, títulos promocionales ni secciones nuevas. La vista completa elimina la sombra del marco.

## Contrataciones

Los datos públicos siguen en src/data/portfolio.ts. El encabezado muestra únicamente un enlace «Contrataciones» si existe un email, WhatsApp o perfil verificado, en ese orden. Si los canales están en null no hay enlaces ficticios ni avisos de configuración. No existe una página de contacto ni formulario.

## Rutas y Vercel

La raíz presenta la galería. Los enlaces anteriores de municipios, lugares conocidos y colecciones redirigen a ella; los desconocidos muestran recuperación. Se reconocen entradas del antiguo HashRouter.

Se conserva Vite con base raíz, salida dist y reescritura SPA en vercel.json. El dominio de producción no está documentado; configurar canonical y URL social absoluta cuando se confirme. La publicación se realiza mediante Git después de las comprobaciones locales; el despliegue remoto de Vercel se verifica por separado.

Ver AUDIT.md para las pruebas y sus límites.
