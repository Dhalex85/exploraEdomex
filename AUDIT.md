# Auditoría de EXPLORA EDOMEX — 17 de noviembre de 2026

Ronda de corrección y limpieza, con commit local autorizado por el usuario. Sin push ni despliegue. Se conserva el alcance: Axapusco → Xala → Restaurante San Francisco y Otumba → Estación del Ferrocarril.

## Correcciones

- src/hooks/useRouteScroll.ts:35 — el scroll/foco aplazado podía interferir con el siguiente clic. Ahora se resuelve durante el efecto de layout; comprobados enlaces consecutivos, anclas e historial.
- src/styles/site.css:113 — el desplegable se alinea con el extremo de la navegación para permanecer dentro de pantallas de escritorio estrechas. Comprobado alrededor de 901 px.
- src/components/Nav.tsx:58 — se devuelve el foco al botón móvil si un cambio de tamaño oculta el desplegable enfocado.
- src/styles/destination.css:56 — las fotos panorámicas ya no se fuerzan a un recorte vertical en móvil. Imagen completa y texto debajo; el escritorio conserva su composición.
- src/styles/destination.css:76 — Axapusco ya no se parte a 320 px.
- src/styles/otumba-film.css:40 — escala tipográfica fluida para evitar que el título se desacomode a 768 px.

## Limpieza

Se eliminaron 113 archivos obsoletos: 12 módulos sin conexión con la aplicación, 75 recursos públicos sin referencias, 23 originales de prototipos anteriores, 2 scripts antiguos y la configuración de Tailwind. Los primeros 112 sumaban 43,461,236 bytes; no se cuentan aquí los archivos retirados de node_modules. Tailwind no participaba en los estilos actuales: se retiró junto con 41 paquetes de su árbol. Autoprefixer se conserva.

Se simplificaron los créditos para describir únicamente el material vigente. Permanecen los originales propios, las fuentes necesarias para regenerar imágenes actuales, el logo transparente y el video. Se retiraron reglas CSS de navegación que ya no tenían elementos asociados.

## Validación reproducible de imágenes

`npm run audit:site` comprueba los datos reales de la aplicación y su grafo de imports. Valida existencia y decodificación de imágenes públicas, dimensiones intrínsecas, anchos de srcSet, proporciones, textos alternativos, créditos y pertenencia de lugares a municipios. Verifica SHA-256 de las cuatro fotografías originales propias y del logo oficial. Reporta código y recursos públicos sin referencia; no borra archivos.

Resultado final: 7 objetos fotográficos principales, 38 recursos públicos referenciados, cero incidencias, cero módulos o recursos públicos sobrantes. La panorámica del pie, iconos, fuentes y recursos del video también se incluyen en el inventario público. El video y su componente permanecen sin cambios.

## Navegador y compilación

- Cinco rutas canónicas en cinco tamaños: 320, 390, 768, aproximadamente 901 (902 efectivos) y 1440 px; 25 combinaciones sin desbordamiento horizontal ni imágenes rotas en las vistas comprobadas.
- Revisión adicional de navegación en horizontal a 844 × 390.
- Menú móvil: apertura, cierre, Escape, ciclo de foco y restauración del scroll del fondo. Desplegable de escritorio y Escape.
- Ancla a municipios: foco en el encabezado, situado bajo la barra fija. Navegación rápida a Otumba y vuelta mediante historial.
- Galería: las tres fotografías, siguiente, flechas de teclado, Escape y devolución de foco al botón de origen. Las tomas propias mantienen su proporción completa.
- Video: fuente móvil bajo /exploraEdomex/, duración de 76.3763 s, reproducción con avance del tiempo y pausa.
- Redirección de /destinos/mi-restaurante y recuperación de combinación municipio/lugar inválida.
- Consola de producción comprobada sin errores ni advertencias. Sitio en base raíz revisado en desarrollo.
- `npm run build` y `npm run build:pages`: correctos, con TypeScript estricto.
- Compilación de Pages: JS principal 73.79 kB gzip; CSS 8.66 kB gzip; animación 46.39 kB gzip bajo demanda.

Captura móvil verificada: C:/Users/dany/.codex/visualizations/2026/11/17/01a1eaa6-e1cb-7743-ad83-133e0d617d5f/auditoria/restaurante-320.jpg. Matriz de resultados: responsive.json en esa carpeta.

## Dependencias y límites

`npm audit --omit=dev`: cero vulnerabilidades. `npm audit` completo: ocho alertas altas en el árbol de herramientas de desarrollo (Vite y gh-pages), derivadas del mismo aviso de picomatch. La [ficha oficial GHSA-fc5q-39xc-vjpf](https://github.com/advisories/GHSA-fc5q-39xc-vjpf), consultada el 17 de noviembre, indica que no hay versión parcheada. No se aplicaron downgrades forzados ni overrides incompatibles. No hay entrada de patrones glob de visitantes en esta aplicación estática. El pendiente debe revisarse al publicarse un parche del proveedor.

Se aplicaron [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md), responsive-design y criterios de frontend-design. Reduced motion se revisó en código; no se cambió la preferencia del sistema del usuario. No se midieron Lighthouse/Core Web Vitals ni se probaron dispositivos físicos. La auditoría manual no equivale a una certificación WCAG.
