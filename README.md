# EXPLORA EDOMEX

Portafolio de fotografía aérea en React, TypeScript y Vite. Una sola presentación oscura a pantalla de navegador: ocho fotografías propias de dron, sin menús, bloques de texto, video ni fotografía del restaurante.

## Desarrollo

- `npm ci`: instalar dependencias fijadas.
- `npm run dev`: revisión local.
- `npm run prepare:images`: generar catálogo y versiones web.
- `npm run build`: preparar imágenes, comprobar tipos y compilar a dist.
- `npm run preview`: revisar la compilación de producción.
- `npm run audit:site`: validar imágenes, metadatos, archivos e integridad de los maestros.
- `npm run test:gallery`: verificar 361 condiciones geométricas y 100 secuencias aleatorias sin duplicados.

## Fotografías

`content/photographs.json` es la fuente del catálogo. Cada entrada contiene id, master, location, alt, order, featured y campos opcionales title, collection y date. `published: false` excluye una entrada del catálogo publicado sin eliminar su maestro. La fotografía del restaurante y la toma vertical de globos están desactivadas así.

Los maestros de Teotihuacán, Xala y Otumba permanecen intactos en assets-src; también se conserva el maestro de la foto anterior de las letras, ahora desactivada. Las cuatro tomas DJI se conservan en assets-src/teotihuacan-propias; edit1 ya formaba parte del catálogo y no se duplica. El script genera WebP/AVIF de 320, 640, 1200, 1920 y hasta 2560 px sin ampliar los originales ni cambiar su color. Escribe src/data/generated/photographs.json y conserva su caché en .cache. El catálogo mantiene su orden editorial para los metadatos; la presentación se mezcla una vez al abrir el documento, sin modificar ese catálogo ni repetir fotos dentro del recorrido. Cada recarga genera una nueva secuencia; las miniaturas y el historial anterior/siguiente permanecen estables durante la visita. featured selecciona la imagen social. No editar manualmente el archivo generado.

La imagen utiliza contain y una transformación calculada para llenar el marco en la vista inmersiva. El botón de ampliar o tocar la imagen interpola suavemente hasta el encuadre completo, sin alterar los archivos ni sus proporciones. El logo oficial permanece transparente y sin cambios; se sirve su derivado ligero.

De Xala se publica únicamente paisaje-0022-actualizado.jpg, con el pie exacto «Xala». La versión anterior del paisaje queda conservada fuera de publicación; sus derivados están en assets-src/archivo-web/xala-paisaje-anterior. Las dos fotos de las letras están desactivadas por indicación del propietario: sus maestros se conservan intactos y sus derivados quedan fuera de public, en assets-src/archivo-web/villa-cristo-rey-letras y assets-src/archivo-web/xala-letras.

## Comportamiento de la galería

Encabezado independiente, fotografía en su propio marco y pie con miniaturas y controles fuera de la imagen. Ningún texto o control se superpone a la fotografía y no se añaden velos de color. Una tira de ocho miniaturas permite elegir directamente una toma. La fotografía vertical está excluida; su maestro permanece intacto y sus derivados se conservan fuera de public en assets-src/archivo-web/teotihuacan-globos-sol.

Entrada de dron: hélices y despegue (0–3200 ms), apertura del marco (1400–3000 ms) y asentamiento de la foto (1400–3600 ms). El dron tiene detalles azules, ámbar y bugambilia. Se espera a la imagen decodificada antes del revelado. Se ejecuta una vez por carga del documento, no al cambiar de foto ni al regresar desde otra ruta. Recargar permite verla de nuevo. Cualquier control o tecla de navegación la omite; el botón Omitir intro pasa el foco a la fotografía. Con movimiento reducido se omite, y el avance automático empieza al terminar la entrada. Sin librerías nuevas.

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

Grafito #1B1D20 y un lienzo ligeramente más profundo #16181B; nunca negro puro como fondo principal. Pies editoriales en Instrument Serif en escritorio y Archivo en móvil, contador discreto de fotografías y controles táctiles mínimos. Sin menús, títulos promocionales ni secciones nuevas. La vista completa elimina la sombra del marco. El pie utiliza una escala contenida y las miniaturas ganan tamaño y visibilidad; el ámbar del dron identifica la selección y la línea de progreso. El botón de encuadre muestra una etiqueta desde 600 px y conserva solo su icono en pantallas pequeñas.

## Contrataciones

Los datos públicos siguen en src/data/portfolio.ts. El encabezado muestra únicamente un enlace «Contrataciones» si existe un email, WhatsApp o perfil verificado, en ese orden. Si los canales están en null no hay enlaces ficticios ni avisos de configuración. No existe una página de contacto ni formulario.

## Rutas y Vercel

La raíz presenta la galería. Los enlaces anteriores de municipios, lugares conocidos y colecciones redirigen a ella; los desconocidos muestran recuperación. Se reconocen entradas del antiguo HashRouter.

Se conserva Vite con base raíz, salida dist y reescritura SPA en vercel.json. El dominio de producción no está documentado; configurar canonical y URL social absoluta cuando se confirme. La publicación se realiza mediante Git después de las comprobaciones locales; el despliegue remoto de Vercel se verifica por separado.

Ver AUDIT.md para las pruebas y sus límites.
