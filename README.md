# Taller de stickers ✦

App web de código libre para crear stickers con fotos, lista para imprimir.

Sube una foto, recorta a la persona u objeto, elige un diseño (etiqueta de vinilo, silueta troquelada, pase VIP, licencia de DJ, polaroid… 28 tipos), arma collages en un lienzo libre, vectoriza y exporta PNG a 300 ppp o **hojas PDF con línea de corte vectorial** para la imprenta.

## Qué trae

| Pantalla | Qué hace |
|---|---|
| **Inicio** | Portada, tu foto de referencia (se guarda solo en tu navegador) y accesos |
| **Crear con IA** | Claude dibuja stickers en SVG: desde texto, *Sorpréndeme*, *Fusionar ideas*, *Mutar*, *Director de arte* |
| **Estudio** | 24 plantillas y 11 formas; textos, encuadre, colores, tamaño, acabado (mate/brillo/holo), vista sobre vinilo de 12 cm, revisión antes de imprimir |
| **Lienzo** | Editor tipo Canva × Shuffles: capas, recorte inteligente (GrabCut / color), biblioteca de recortes, textos, elementos, barajar |
| **Vectorizar** | Convierte cualquier imagen a SVG (ilustración, póster, una tinta, detallado) |
| **Catálogo** | Todos los diseños con tu foto |
| **Imprimir** | Producción en lote, ZIP, PDF por hojas, imprimir tus propios archivos |
| **Bandeja** | Lo que creas en cualquier pantalla queda ahí y se manda a otra |
| **Asistente IA** | Le hablas y opera la app (cambia diseños, textos, colores, crea, vectoriza) |

## Instalarla en el celular (gratis)

1. Entra desde un computador a **https://app.netlify.com/drop** y arrastra la carpeta `taller-de-stickers` completa. Te da un enlace del tipo `https://algo.netlify.app` (si creas una cuenta gratis, el enlace no caduca y puedes cambiarle el nombre).
2. Abre ese enlace en el celular:
   - **iPhone (Safari):** botón Compartir → **Agregar a pantalla de inicio**.
   - **Android (Chrome):** menú ⋮ → **Instalar app** (o el botón *Instalar app* de la barra de arriba).
3. Queda con su ícono, se abre a pantalla completa y funciona sin internet (menos la IA y el recorte con OpenCV).

Alternativa: GitHub Pages (Settings → Pages) en un repositorio con estos archivos.

## Usarla

Es una página estática: no necesita servidor ni instalación.

```bash
# opción 1: abrir directo
open index.html            # o doble clic

# opción 2: servidor local (recomendado)
python3 -m http.server 8080
# luego abre http://localhost:8080
```

Para publicarla gratis: **GitHub Pages**, Netlify o Vercel (sube la carpeta tal cual).

### Funciones que dependen de Claude

Crear con IA, Director de arte, el Asistente y la instalación como app de escritorio usan las capacidades de los artifacts de Claude (`window.claude.use("sample")`, `"downloads"`, `"desktop"`). Fuera de Claude la app funciona igual pero esas funciones se apagan solas y las descargas usan la descarga normal del navegador. Para tener IA fuera de Claude se puede conectar la API de Anthropic desde un pequeño backend (ver `docs/ARQUITECTURA.md`).

## Modificarla

- `index.html` – estructura de todas las pantallas.
- `css/estilos.css` – estilos. Las variables de color están en `:root` (paleta: verde ácido `#c8f031`, azul `#2f5bff`, naranja `#ff5a1f`, tinta `#17140f`, papel `#efe9df`). El último bloque `=====` es el que manda.
- `js/app.js` – toda la lógica, dividida en bloques `/* ---------- nombre */`.
- `docs/ARQUITECTURA.md` – mapa de bloques y cómo agregar un diseño, una forma o una pantalla.

Ideas abiertas para contribuir: Sticker DNA y colecciones, biblioteca que se guarde (IndexedDB), más plantillas dosmileras (casete, CD, discman), línea de corte automática para siluetas, versión móvil instalable (PWA con service worker al hospedarla fuera de Claude).

## Créditos y licencias de terceros

- Código de la app: **MIT** (ver `LICENSE`).
- [jsPDF](https://github.com/parallax/jsPDF) (MIT) y [JSZip](https://github.com/Stuk/jszip) (MIT/GPLv3) desde cdnjs.
- [OpenCV.js](https://opencv.org) (Apache 2.0) vía jsDelivr, cargado solo al usar el recorte con IA.
- Tipografías de Google Fonts (SIL Open Font License): Anton, Caveat, Instrument Serif, Inter Tight, Montserrat, Archivo Black, Space Grotesk, Big Shoulders Display.

Usa fotos propias y con permiso de quienes aparecen. No incluyas personajes, logos ni obras de terceros en los diseños.
