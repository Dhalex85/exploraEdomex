# Créditos de los recursos actuales — EXPLORA EDOMEX

Solo se documenta el material utilizado por la aplicación vigente. Las imágenes y secciones de prototipos anteriores se retiraron durante la auditoría. Todas las imágenes se sirven localmente; no hay servicios externos de fotografías en tiempo de ejecución.

## Fotografías propias del equipo

El usuario identifica el material del proyecto como propio. No se asigna una licencia abierta a estas fotografías. Los originales se conservan intactos; el sitio usa versiones WebP con reducción proporcional, sin generación de contenido, retoques ni alteraciones de color. La galería y el visor muestran cada toma completa. Las tarjetas y las portadas de escritorio pueden usar encuadres CSS.

| Lugar | Original aportado | Copia en assets-src | Versiones públicas |
| --- | --- | --- | --- |
| Restaurante San Francisco, Xala, Axapusco | portada.jpg | san-francisco-portada.jpg | destinos/restaurante-san-francisco/portada-{640,1000,1448}.webp |
| Estación de Otumba, andén y vías | dos.jpg | otumba-propias/anden-aereo.jpg | destinos/estacion-otumba/anden-aereo-{640,1200,1920,2560}.webp |
| Entorno de la estación de Otumba | tres.jpg | otumba-propias/entorno-aereo.jpg | destinos/estacion-otumba/entorno-aereo-{640,1200,1920,2560}.webp |
| Vista cenital junto a las vías de Otumba | UNO.jpg | otumba-propias/vista-cenital.jpg | destinos/estacion-otumba/vista-cenital-{640,1200,1920,2560}.webp |

Las rutas de la última columna se resuelven bajo public/images/. Los cuatro originales y el logo se verifican por SHA-256 mediante `npm run audit:site`. El restaurante mide 1448 × 679 px; las tres fotos aéreas originales miden 8184 × 6136 px.

Regeneración: `node scripts/prepare-san-francisco-cover.mjs` y `node scripts/prepare-otumba-photos.mjs`. El video propio de Otumba y su póster se documentan en public/videos/otumba/README.md y se conservan sin cambios.

## Referencias fotográficas pendientes de sustituir

### Villa del Carbón — portada del inicio

- Autor: Oscar Garcia Medina.
- Fuente: [Pexels](https://www.pexels.com/photo/scenic-landscape-of-a-lake-12302974/).
- Licencia: [Licencia Pexels](https://www.pexels.com/license/).
- Original: assets-src/villa-del-carbon-reference.jpg.
- Versiones: images/site/aerial-cover-{800,1600,2400}.webp y aerial-cover-mobile.webp.
- Tratamiento: recorte y reducción a WebP. El velo de contraste y el movimiento son efectos de interfaz.
- La interfaz la identifica como referencia; no añade Villa del Carbón al catálogo ni la atribuye al equipo.
- Regeneración: scripts/prepare-aerial-cover.mjs.

### Axapusco — portada, tarjeta municipal y panorámica de cierre

Autor: Subsecretaría de Turismo del Estado de México. Fuente: Wikimedia Commons. Las versiones reducidas mantienen [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

| Toma | Archivo de origen en Commons | Original de trabajo | Versiones en public/images |
| --- | --- | --- | --- |
| Capilla de San Miguel Ometusco | [Fachada de la capilla](https://commons.wikimedia.org/wiki/File:Fachada_de_la_Capilla_de_Hacienda_Real_San_Miguel_Ometusco,_Axapusco.jpg) | axapusco-capilla.jpg | municipios/axapusco/portada-{640,1000,1600}.webp |
| Patio de la Hacienda Real San Miguel Ometusco | [Vista lateral](https://commons.wikimedia.org/wiki/File:Vista_Lateral,_Hacienda_Real_San_Miguel_Ometusco,_Axapusco.jpg) | axapusco-hacienda-lateral.jpg | municipios/axapusco/patio-{640,1000,1600}.webp |
| Panorámica de San Miguel Ometusco | [Panorámica](https://commons.wikimedia.org/wiki/File:San_Miguel_Ometusco,_Axapusco_banner.jpg) | axapusco-panorama.jpg | municipios/axapusco/panorama-{1000,1920}.webp |

Son fotografías de San Miguel Ometusco, Axapusco. No se presentan como fotografías de Xala ni del Restaurante San Francisco. Se aplica reducción y conversión a WebP, sin modificar los originales. Regeneración: scripts/prepare-editorial-images.mjs.

## Marca, fuentes e iconos

- Logo oficial: public/images/logo.png, transparente y sin cambios. SHA-256: d07136c77140cafef61721ba78edf78aaf12ec77f168cf506484f9a81ed76047.
- Favicon y Apple Touch Icon: derivados del lente del logo; scripts/prepare-favicon.mjs conserva el original.
- Archivo: Omnibus-Type, SIL Open Font License 1.1. https://fonts.google.com/specimen/Archivo
- Instrument Serif: Rodrigo Fuenzalida / Frag Type, SIL Open Font License 1.1. https://fonts.google.com/specimen/Instrument+Serif
- Las fuentes se sirven localmente desde public/fonts. Los títulos principales usan Georgia del sistema.
- Lucide: ISC License. https://lucide.dev/license
- GSAP: https://gsap.com/standard-license/
