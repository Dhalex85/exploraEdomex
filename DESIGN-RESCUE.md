# Galería aérea inmersiva

Siete fotografías propias en una galería con encabezado y controles independientes. Se mantiene el logo oficial transparente, el fondo grafito #1B1D20, Instrument Serif y Archivo. Los colores proceden de las fotografías. No hay textos ni controles encima de la imagen, por lo que tampoco se utilizan velos sobre las fotografías.

La ubicación se presenta como pie editorial amplio. La tira inferior permite recorrer las siete tomas mediante miniaturas, selección directa, teclado y controles anteriores. En móvil utiliza desplazamiento horizontal y mantiene visible la foto seleccionada. La fotografía vertical se conserva fuera de publicación. La imagen tiene su propia fila; encabezado y controles quedan fuera de su encuadre tanto en móvil como en escritorio. El orden se mezcla al abrir la página, manteniendo siete fotos únicas y miniaturas estables durante la visita.

## Entrada: un solo gesto

Duración total de 3.6 segundos. Carcasa azul con acentos ámbar y bugambilia en las hélices; el color queda concentrado en la ilustración del dron. El logo oficial sigue intacto.

| Elemento | Papel | Inicio | Duración | Relación |
| --- | --- | --- | --- | --- |
| Dron y hélices | Protagonista | 0 ms | 3200 ms | El despegue conduce la mirada al revelado |
| Apertura del marco | Apoyo | 1400 ms | 1600 ms | Se solapa con la salida del dron |
| Fotografía | Apoyo | 1400 ms | 2200 ms | Se asienta mientras se abre el marco |

El logo, las miniaturas y los controles permanecen quietos para conservar referencias visuales. No se anima texto por separado. La animación se omite con movimiento reducido y se interrumpe inmediatamente al actuar. Se revisaron fotogramas del tramo entre el despegue y la apertura para comprobar el relevo entre dron y fotografía.

Las fotografías cambian con fundido direccional de 800 ms, conservando las capas salientes y su encuadre hasta concluir. Los movimientos utilizan transform y opacity; no hay animación por fotograma desde React ni dependencias de animación añadidas. La pausa conserva el tiempo restante.

La toma edit1 no se duplica; la foto DJI 0049 adjunta dos veces aparece una sola vez. No se alteran originales ni el logo. Sin video ni fotografía del restaurante en la galería.
