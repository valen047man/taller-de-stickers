# Arquitectura

Todo corre en el navegador. `js/app.js` está dividido en bloques; busca el marcador `/* ---------- nombre` para saltar a cada uno.

| Bloque | Para qué sirve |
|---|---|
| `geometry` | Formas: `box()` (caja interna), `path()` (dibujo de la forma), `XP/XB` formas por puntos (pase, boleta, sello, corazón…). |
| `drawing helpers` | Foto con encuadre/rotación, grano, viñeta, texto en arco, halftone, duotono, código de barras. |
| `templates` | `renderCore()` dibuja cada plantilla clásica (sello, aro, marco, troquel, halftone, editorial, duo, siluetas). `render()` añade el borde de troquel. |
| `diseños con layout propio` | Objeto `X2`: licencia, VIP, boleta, hola, carta, polaroid, fotomatón, postal, se busca, revista, vinilo, estallido, glitch, corazón. |
| `UI` | Estudio: opciones `opts()`, dibujo de la plancha, vista vinilo, acabados, arrastre/pellizco de la foto, exportar PNG. |
| `lote` | Producción en lote: combinaciones fotos × estilos × formas, vista previa y ZIP. |
| `referencias` | Lista de estilos con enlaces de búsqueda. |
| `catálogo curado` | `PRESETS` → catálogo con filtros y render perezoso. |
| `PDF para imprenta: foto 300 ppp + línea de corte vectorial` | `makePDF()` arma hojas con jsPDF; `cutLine()` dibuja la línea de corte magenta en vector. |
| `stickers propios` | Imprimir archivos propios con forma de corte. |
| `lienzo (Canva × Shuffles)` | Editor de capas `E`, recorte inteligente, biblioteca, plantillas, barajar, exportar. |
| `laboratorio IA: Claude dibuja stickers en SVG` | Prompts, `createLab()`, mutaciones y director de arte con la capacidad `sample`. |
| `bandeja compartida entre secciones` | `trayList()` junta recortes, stickers IA y archivos; los manda a Lienzo/Estudio/Imprimir. |
| `vectorizar: posterizado + trazado de contornos + suavizado → SVG` | k-means de colores, trazado de bordes por máscara, simplificación RDP y curvas. |
| `foto de referencia: neutral por defecto, cada persona pone la suya (se guarda solo en su navegador)` | Ilustración neutra + `localStorage`. |
| `vistas: una herramienta por pantalla` | Router por `#hash` (`show()`, `go()`), stickers arrastrables de portada. |
| `asistente IA: le hablas y opera la app con herramientas` | Chat con herramientas (`AI_TOOLS`) que manejan la app. |
| `instalar como app (app de escritorio de Claude)` | Ícono y botón de instalar con la capacidad `desktop`. |

## Agregar un diseño nuevo

1. Si usa una forma propia, agrégala en `XP` (puntos de 0 a 1) y `XB` (caja), y en `SHAPES` para que salga en la lista.
2. Escribe su función dentro del objeto `X2`: `nombre(c,N,o){…}` dibuja en un lienzo de `N×N` px con las opciones `o` (foto `o.img`, textos `o.top/o.bot/o.name/o.num`, colores `o.a/o.b/o.tc`).
3. Agrégalo a `TPLS` (nombre visible) y, si fuerza una forma, a `FORCE`.
4. Para que aparezca en el catálogo, súmalo a `PRESETS` con su categoría.

## Agregar una pantalla

Crea un `<section class="band view" id="mi-pantalla" hidden>` en `index.html`, agrega el enlace en la barra (`.topbar .links`) y el id en `VIEWS`.

## IA fuera de Claude

Las llamadas pasan por `SMP` (la capacidad `sample`). Para hospedarla en otro lado, reemplaza `SMP(...)`/`SMP.json(...)` por una función que llame a tu backend con la API de Anthropic (nunca pongas la clave en el navegador).

## Impresión

- 300 ppp: `px = cm / 2,54 × 300`.
- Sangrado 2 mm y línea de corte magenta (CutContour) en el PDF.
- Vinilo acrílico de los premios: Ø 12 cm, centro libre ~5 cm → stickers de 4–4,5 cm.
