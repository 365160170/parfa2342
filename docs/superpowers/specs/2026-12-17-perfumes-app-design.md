# Diseño: app "¿Qué perfume me pongo hoy?" (GitHub Pages)

Fecha: 2026-12-17 · Fuente de verdad del producto: [PRODUCT.md](../../../PRODUCT.md) · Archivo original: `D:\Mi colección de perfumes.html`

## Intención

Una sola persona, en el celular, mientras se arregla para salir, quiere saber en segundos qué perfume de **su** colección (13 frascos) usar según ocasión, clima y hora. Hoy existe un HTML que funciona pero se siente como página web con formularios; el objetivo es que se sienta como una app instalada, moderna, con cero look de plantilla/IA.

## Metas

- Al abrir, la recomendación ya está a la vista (sin pasos previos).
- Cambiar ocasión = un toque. Ajustes finos (impresión, espacio, estilo) escondidos en una hoja.
- Lo esencial en tarjeta; detalle completo solo al abrir la ficha.
- Instalable (PWA), funciona sin internet, se siente fluida en el celular.
- Publicada en GitHub Pages.

## No-metas

- Registro de usos, valoraciones, duración, rotación, exportar/importar (quitados por el usuario).
- Editor de perfumes en la página (se agregan editando el archivo de datos).
- Sincronizar entre dispositivos, cuentas, backend.

## Anti-metas (falla aunque funcione)

- Que parezca plantilla o "hecha con IA".
- Fichas largas / demasiado texto en la vista principal.
- Varios menús antes de ver la recomendación.
- Tirones, cargas lentas o animaciones pesadas.

## Restricciones

- HTML/CSS/JS estático, sin compilación, en GitHub Pages (URL pública; nada privado en la página).
- Español (es-MX); calibrado para Aguascalientes.
- Accesibilidad: contraste AA, objetivos táctiles de 44 px, `prefers-reduced-motion`, usable al 200 % de zoom.
- Sin imágenes de tiendas (derechos, links rotos).

## Enfoques considerados

| Enfoque | Trade-off | Decisión |
|---|---|---|
| **A. HTML estático mejorado + PWA**, datos en archivo aparte | Sin compilación, rápido; sin editor visual | **Elegido** |
| B. React/Vite | Más estructura, compilar en cada cambio; sobra para 13 perfumes | Descartado |
| C. A + editor en página | Datos solo en un navegador; mismo problema que el registro | Descartado por el usuario |

Mundo visual: se presentaron 5 direcciones (carta de colores, tira secante, muro de streaming, señalética de aeropuerto, estándar de apps). **El usuario eligió "Muro de streaming".** Boceto elegido: `.impeccable/mocks/decision/challenger-streaming.html`. Referencia de calidad: `.impeccable/reference/streaming-hero.png` y `streaming-board.png`.

## Lo decidido

**Mundo (streaming):** fondo oscuro neutro; el arte de cada perfume es el único color fuerte; borde de foco con el color del perfume; títulos en display condensado en mayúsculas, texto en sans de lectura. Movimiento firma: la tarjeta enfocada crece y revela nombre, afinidad y notas mientras la fila se levanta y el resto se atenúa.

**Pantallas** (barra inferior en celular; riel lateral en escritorio; rutas con `#` para enlaces directos):

1. **Hoy** — portada a todo ancho con el perfume ganador (arte, nombre, % de afinidad estimada, atomizaciones, botones "Ver ficha" y "Comparar top 3"). Encima: clima + momento + chips de ocasión deslizables. Botón "Ajustar" abre hoja con impresión, espacio y estilo. Debajo, filas deslizables: "También para esta salida" (siguientes del ranking), filas por otras ocasiones, "Favoritos".
2. **Colección** — búsqueda, chips de filtro (Todos, Aromante, De marca, Frío, Calor, Todo el año, Regalos 30 ml, Favoritos), cuadrícula de pósters.
3. **Comparar** — hasta 3 perfumes en columnas (referencia, afinidad con la salida actual, familia, notas, dulzura/frescura/intensidad, clima, mejor para, atomizaciones, cuándo elegir otro).
4. **Guía** — tabla por ocasión, calendario anual, notas de aplicación, variantes por confirmar, fuentes.
5. **Ficha** (hoja desde abajo) — todo el detalle del perfume + favorito.

**Lógica:** se conserva el algoritmo de puntaje del archivo original (ocasión, clima, momento, impresión, espacio, estilo), **sin** los términos de valoración personal y rotación. Se conservan los textos "afinidad estimada, no probabilidad de cumplidos" y "recomendaciones orientativas".

**Clima:** automático con Open-Meteo (gratis, sin clave), usando coordenadas fijas de Aguascalientes (sin pedir permiso de ubicación); se puede cambiar a mano. Sin internet: se usa la estimación por mes, como hoy. *(Llamada mía: evita el aviso de permisos cada vez.)*

**Datos:** `data/perfumes.js` con perfumes, detalles y ocasiones; agregar uno = agregar un objeto.

**Favoritos:** se mantienen en `localStorage` (solo ese navegador).

## Decidido después de la revisión

- **Arte:** el usuario eligió generar 13 imágenes de ambiente (escena de las notas, sin frascos, logos ni marcas). Confirmar el costo en créditos antes de generar. Cada imagen guarda su prompt (procedencia).
- **Diseño aprobado** por el usuario el 2026-12-17.

## Pendiente del usuario

- **Publicación:** usuario de GitHub y nombre del repositorio; subir y activar Pages requiere su permiso explícito.

## Llamadas del constructor (revisión)

- Al abrir: ocasión y momento según hora y día; recuerda la última ocasión elegida; si no, "Uso diario".
- Clima automático → mismos cortes que el original: frío < 17 °C, templado 17–25 °C, calor > 25 °C.
- Rutas relativas (service worker, manifest, `#rutas`) para funcionar con cualquier nombre de repo.
- El campo de arte existe desde el inicio con un respaldo de color; las imágenes reales entran sin tocar código.

## Lo que queda al constructor

Tipografías exactas, tokens, tamaños, curvas de animación, estructura de archivos interna, iconos (SVG propios, sin emoji), estrategia de caché del service worker, una prueba pequeña con `node` para el puntaje.
