# Galería aérea inmersiva

Ocho fotografías propias en una presentación de borde a borde. Se mantiene el logo oficial transparente, el fondo grafito #1B1D20, Instrument Serif y Archivo. Los colores proceden de las fotografías. Los velos sobre las imágenes sirven únicamente para la lectura del logo y los controles.

La ubicación se presenta como pie editorial amplio. La tira inferior permite recorrer las ocho tomas mediante miniaturas, selección directa, teclado y controles anteriores. En móvil utiliza desplazamiento horizontal y mantiene visible la foto seleccionada. La fotografía vertical abre completa; los encuadres completos respetan el espacio del encabezado y los controles.

## Entrada: un solo gesto

| Elemento | Papel | Inicio | Duración | Relación |
| --- | --- | --- | --- | --- |
| Dron y hélices | Protagonista | 0 ms | 2000 ms | El despegue conduce la mirada al revelado |
| Apertura del marco | Apoyo | 800 ms | 1200 ms | Se solapa con la salida del dron |
| Fotografía | Apoyo | 800 ms | 1600 ms | Se asienta mientras se abre el marco |

El logo, las miniaturas y los controles permanecen quietos para conservar referencias visuales. No se anima texto por separado. La animación se omite con movimiento reducido y se interrumpe inmediatamente al actuar. Se revisaron fotogramas del tramo entre el despegue y la apertura para comprobar el relevo entre dron y fotografía.

Las fotografías cambian con fundido direccional de 800 ms, conservando las capas salientes y su encuadre hasta concluir. Los movimientos utilizan transform y opacity; no hay animación por fotograma desde React ni dependencias de animación añadidas. La pausa conserva el tiempo restante.

La toma edit1 no se duplica; la foto DJI 0049 adjunta dos veces aparece una sola vez. No se alteran originales ni el logo. Sin video ni fotografía del restaurante en la galería.
