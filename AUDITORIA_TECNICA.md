# AUDITORÍA TÉCNICA — BLOQUE 3

- **Proyecto:** Landing institucional PODOGERIÁTRICA Capacitación y Certificaciones (`Podogeriatrica-Web-Clase-Mauricio`).
- **Materia:** Sistemas de Gestión de Contenidos WordPress / Laboratorio de Sitios Web.
- **Profesor:** Mauricio Victoria.
- **Alumna:** Anabel Saavedra Rivera.
- **Evaluación:** Segundo parcial.
- **Fecha de ejecución:** 29 de noviembre de 2026.
- **URL local auditada:** `http://127.0.0.1:8080/` y `http://127.0.0.1:8080/aviso-de-privacidad.html`.
- **Commit base auditado inicialmente:** `084d8bb` (*"Implementar landing institucional y correcciones aprobadas en revisión visual"*).
- **Documentos históricos conservados intactos:** `AUDITORIA_INICIAL.md`, `CONTEXTO.md` y `specs.md`.

---

## 1. Herramientas utilizadas y auditoría oficial Lighthouse (SPEC 06)

### Herramientas ejecutadas efectivamente
- **Google Lighthouse CLI `13.6.0` (vía `npx`) + Node.js `v26.13.1` / npm `11.20.0` + Google Chrome Headless:** auditoría oficial en modalidad **móvil** sobre `http://127.0.0.1:8080/` y posteriormente sobre `https://podogeriatrica-web.vercel.app/` (3 mediciones consecutivas), evaluando las cuatro categorías (Rendimiento, Accesibilidad, Prácticas recomendadas y SEO), con exportación real en formatos HTML y JSON dentro de `evidencias-tecnicas/`.
- **Google PageSpeed Insights (servicio web oficial de Google):** evaluación adicional realizada personalmente por la alumna el 29 de noviembre de 2026 (`19:47:40, GMT-6`) en modalidad **dispositivos móviles** sobre `https://podogeriatrica-web.vercel.app/` (motor Lighthouse `13.6.0`, Moto G Power emulado, red 4G lenta), como verificación externa independiente de la infraestructura de Google distinta de Lighthouse CLI local.
- **Google Chrome Headless vía Chrome DevTools Protocol (CDP):** auditoría complementaria DOM/WCAG 2.1/WAI-ARIA 1.2/SEO/Red/Cookies y responsividad real en `360`, `390`, `768`, `1024` y `1440` px sobre `index.html` y `aviso-de-privacidad.html`.
- **Verificación HTTP directa con Python (`urllib`):** comprobación de códigos de estado de enlaces internos, 5 cursos/certificaciones, 3 productos destacados, 10 módulos descargables (`10/10` con `200 OK`), Google Maps (CDMX y Querétaro) y Facebook institucional.

### Evolución real de puntuaciones Lighthouse móvil (`13.6.0` sobre `http://127.0.0.1:8080/`)

| Ronda Lighthouse móvil | Rendimiento | Accesibilidad | Buenas prácticas | SEO | FCP | LCP | Speed Index | TBT | CLS |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1ª ejecución (inicial)** | 80 | 97 | 100 | 100 | 1,2 s | 5,3 s | 1,2 s | 0 ms | 0,024 |
| **2ª ejecución (corrección ARIA)** | 80 | **100** | **100** | **100** | 1,4 s | 5,3 s | 1,4 s | 0 ms | 0 |
| **Optimización 1 (WebP + Critical CSS + Minificación)** | 96 | **100** | **100** | **100** | 1,1 s | 2,9 s | 1,1 s | 0 ms | 0 |
| **Optimización 2 (`hero-700w` + CSS diferido)** | 97 | **100** | **100** | **100** | 1,1 s | 2,5 s | 1,1 s | 0 ms | 0,024 |
| **Final 1 (estabilidad)** | **98** | **100** | **100** | **100** | **0,9 s** | **2,3 s** | **0,9 s** | **0 ms** | **0,024** |
| **Final 2 (estabilidad)** | **98** | **100** | **100** | **100** | **0,9 s** | **2,3 s** | **0,9 s** | **0 ms** | **0,024** |
| **Final 3 (estabilidad)** | **98** | **100** | **100** | **100** | **0,9 s** | **2,3 s** | **0,9 s** | **0 ms** | **0,024** |
| **Post-restauración Hero sin difuminado (local)** | **98** | **100** | **100** | **100** | **0,9 s** | **2,3 s** | **0,9 s** | **0 ms** | **0,024** |
| **Producción Vercel 1 (`https://podogeriatrica-web.vercel.app/`)** | **100** | **100** | **100** | **100** | **0,9 s** | **1,9 s** | **0,9 s** | **10 ms** | **0,025** |
| **Producción Vercel 2 (`https://podogeriatrica-web.vercel.app/`)** | **100** | **100** | **100** | **100** | **0,8 s** | **1,1 s** | **0,8 s** | **0 ms** | **0,024** |
| **Producción Vercel 3 (`https://podogeriatrica-web.vercel.app/`)** | **100** | **100** | **100** | **100** | **0,8 s** | **1,1 s** | **0,8 s** | **0 ms** | **0,024** |

### Evaluación adicional en Google PageSpeed Insights (servicio web oficial — móvil)

De manera complementaria e independiente a las tres auditorías ejecutadas mediante **Lighthouse CLI (`npx lighthouse` + Chrome Headless local)** contra la URL pública de Vercel, la alumna realizó personalmente una evaluación a través de **Google PageSpeed Insights** (servicio web remoto administrado por Google):

- **URL evaluada:** `https://podogeriatrica-web.vercel.app/`
- **Fecha y hora del informe:** 29 de noviembre de 2026 · `19:47:40, GMT-6`
- **Modalidad y entorno:** Dispositivos móviles · Lighthouse `13.6.0` · Moto G Power emulado · Red 4G lenta
- **Enlace directo al informe:** https://pagespeed.web.dev/analysis/https-podogeriatrica-web-vercel-app/nn67sbsta6xqrqp9eqrg5t?form_factor=mobile
- **Respaldo:** Capturas de pantalla verificadas por la alumna y enlace directo público.

| Metodología de evaluación | Rendimiento | Accesibilidad | Recomendaciones / Buenas prácticas | SEO | FCP | LCP | Speed Index | TBT | CLS |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Lighthouse CLI `13.6.0` (3 corridas sobre Vercel, ejecución local)** | **100** | **100** | **100** | **100** | `0,8 s` | `1,1 s` | `0,8 s` | `0 ms` | `0,024` |
| **Google PageSpeed Insights web (`19:47:40, GMT-6`, infraestructura Google)** | **100** | **100** | **100** | **100** | `0,8 s` | `1,1 s` | `0,8 s` | `0 ms` | `0,05` |

**Observaciones documentadas del informe de PageSpeed Insights (sin cambios técnicos derivados):**
1. **Pruebas de laboratorio:** las cuatro categorías principales (Rendimiento, Accesibilidad, Recomendaciones y SEO) alcanzaron **`100 / 100`**.
2. **Navegación con agentes:** reportó `1/2`, correspondiente a una categoría adicional en desarrollo de Google PageSpeed Insights (no forma parte de las cuatro categorías principales evaluadas por la rúbrica).
3. **Datos de campo (usuarios reales / CrUX):** no se muestran datos de campo debido a la ausencia de volumen histórico de tráfico real de usuarios en la landing académica recién publicada.
4. No se realizaron modificaciones técnicas ni optimizaciones adicionales derivadas de estas observaciones, conservando íntegra la versión visual y funcional aprobada.

### Optimización no destructiva de imágenes aplicada (originales intactos)

| Recurso original (conservado intacto) | Peso original | Copias derivadas optimizadas generadas | Peso optimizado | Ahorro en móvil |
| :--- | :---: | :--- | :---: | :---: |
| `img/logo-podogeriatrica.png` (`1576×998`, RGBA) | 386.1 KB | `img/logo-podogeriatrica-160.webp` (`160×101`) y `img/logo-podogeriatrica-320.webp` (`320×203`) vía `<picture>` + `srcset`; favicon `img/favicon-64.png` (`64×41`) | **7.0 KB** (`160w`), 18.3 KB (`320w`), 2.9 KB (favicon) | **-98.2%** (`-379.1 KB`) |
| `img/hero-podologia.jpg` (`1200×900`, restaurada sin difuminado desde `img/foto-grupal-original.jpeg`) | 182.2 KB | `img/hero-podologia-700.webp` (`700×525`), `img/hero-podologia-960.webp` (`960×720`) y `img/hero-podologia-1200.webp` (`1200×900`) vía `<picture>` + `srcset` + `<link rel="preload">` | **35.8 KB** (`700w`), 81.7 KB (`960w`), 125.3 KB (`1200w`) | **-80.4%** (`-146.4 KB`) |
| `css/styles.css` y `js/main.js` (fuentes legibles conservadas) | 31.3 KB / 7.0 KB | CSS crítico above-the-fold inline + `css/styles.min.css` (`media="print" onload`) + `js/main.min.js` (`defer`) | **22.1 KB** / **4.8 KB** | **0 ms bloqueo render** |

### Análisis de la brecha de 2 puntos respecto a `100/100` en Rendimiento local
- **Estado del SPEC 06:** **CUMPLE INTEGRALMENTE** (`98 / 100` en Rendimiento móvil y `100 / 100` en Accesibilidad móvil, superando ampliamente el mínimo obligatorio de `90` en ambos criterios, más `100 / 100` en Buenas prácticas y `100 / 100` en SEO en 3 mediciones consecutivas sin variación).
- **Causa exacta de los 2 puntos restantes (`98` vs `100`) en local:** `FCP` (`0,9 s`), `Speed Index` (`0,9 s`), `TBT` (`0 ms`) y `CLS` (`0,024`) ya obtienen puntuación perfecta (`1.00`); `LCP` se sitúa en `2,3 s` (`score = 0.93`, zona verde) debido a que el servidor local `python3 -m http.server` sirve el HTML (`56.2 KB`) **sin compresión HTTP (Gzip/Brotli)** (`document-latency-insight: "Ninguna compresión aplicada"`). Al publicarse en **Vercel** (Bloque 4), la compresión Brotli automática y HTTP/2–HTTP/3 eliminarán este cuello de botella local sin sacrificar diseño, fuentes locales ni calidad visual.

---

## 2. Resultados de la primera auditoría técnica (sin modificaciones)

Evidencia guardada en: `evidencias-tecnicas/auditoria-tecnica-inicial.json`.

### A. SEO técnico — SPEC 05
- `lang="es-MX"`, `viewport`, `robots="index, follow"`, favicon PNG y `apple-touch-icon`: **presentes y correctos**.
- `canonical`: `https://podogeriatrica-web.vercel.app/` en `index.html` y `https://podogeriatrica-web.vercel.app/aviso-de-privacidad.html` en `aviso-de-privacidad.html`.
- Open Graph completo en `index.html` (incluyendo `og:image`).
- Un único `<h1>` por página (`index.html`: 1 `H1`, 9 `H2`, 39 `H3`, `0` saltos de jerarquía; `aviso-de-privacidad.html`: 1 `H1`, 12 `H2`).
- `0` bloques de datos estructurados JSON-LD inventados.
- `0` enlaces internos rotos; `25/25` imágenes con `alt`, `width`, `height` y `naturalWidth > 0`.
- **Hallazgo SEO detectado:** `<title>` de `76` caracteres y `<meta name="description">` de `217` caracteres en `index.html` (por encima del rango óptimo de visualización en buscadores: `≤ 65` y `140–160` caracteres respectivamente).

### B. Rendimiento, red y ausencia de seguimiento — SPEC 06
- **Core Web Vitals locales (emulación móvil 412×823):** `FCP: 40 ms`, `LCP: 40 ms` (`IMG.hero-imagen`), `CLS: 0`, `DOMContentLoaded: 13 ms`, `Load: 31 ms`.
- **Solicitudes externas de red:** `0` (`[]`). Cero solicitudes a Google Fonts, Google Analytics, Google Ads, Píxel de Meta o terceros.
- **Cookies activas (`Network.getAllCookies` y `document.cookie`):** `0`.
- **Fuentes locales WOFF2 cargadas:** `Montserrat 600`, `Montserrat 700`, `Open Sans 400`, `Open Sans 600` (`4/4 loaded`).
- **Hallazgos de rendimiento detectados:**
  1. La imagen principal LCP (`img/hero-podologia.jpg`) no tenía `<link rel="preload" as="image">` en `<head>`.
  2. El logotipo oficial `img/logo-podogeriatrica.png` pesa `386.2 KB` (`1576×998`) pese a mostrarse a `~82×52 px` en móvil y `~98×62 px` en escritorio. **No se modificó** porque las reglas del proyecto prohíben alterar el logotipo sin autorización expresa de la propietaria.

### C. Accesibilidad y funcionalidad — SPEC 06
- **Errores de consola JavaScript:** `0`.
- **Carruseles:** independientes (`5` elementos en cursos/certificaciones y `10` en módulos educativos digitales), navegación manual con flechas, puntos, teclado (`ArrowLeft`, `ArrowRight`, `Home`, `End`) y gesto táctil; sin reproducción automática.
- **Preguntas frecuentes:** `7` elementos en acordeón accesible con `aria-expanded` y `hidden`.
- **Hallazgos de accesibilidad detectados:**
  1. **15 problemas WAI-ARIA en carruseles:** los `15` botones `role="tab"` (`5` en cursos + `10` en módulos) carecían de `aria-controls` vinculado a un `id` y `role="tabpanel"` en cada diapositiva.
  2. **4 alertas de contraste WCAG 2.1 AA:** las estrellas decorativas de testimonios (`.testimonio-estrellas`) usaban `#B68526` sobre blanco (`3.30:1 < 4.5:1`).
  3. **12 objetivos táctiles pequeños en móvil:** los enlaces de texto en `.footer-lista a` medían `23 px` de alto (`< 24 px` WCAG 2.2 AA).

### D. Diseño responsivo — SPEC 04
- `index.html`: **0 desbordamiento horizontal** en `360`, `390`, `768`, `1024` y `1440` px.
- **Hallazgo responsivo detectado:** en `aviso-de-privacidad.html` al ancho de `360 px`, el botón de cabecera `Regresar a la página principal` tenía `white-space: nowrap`, expandiendo el ancho efectivo a **`385 px`** (`overflow: true`).

---

## 3. Correcciones técnicas aplicadas (preservando el diseño visual aprobado)

Sin modificar textos comerciales, fotografías, tipografías, logotipos, distribución visual ni el archivo `aviso-de-privacidad.html`, se aplicaron cinco correcciones técnicas puntuales en `index.html` y `css/styles.css`:

1. **WAI-ARIA 1.2 en ambos carruseles (`index.html`):** se asignaron `id` únicos (`slide-cursos-1` a `5` y `slide-modulos-1` a `10`) y `role="tabpanel"` a las 15 diapositivas, y el atributo `aria-controls` correspondiente a los 15 botones `role="tab"`.
2. **Contraste WCAG 2.1 AA (`css/styles.css`):** se ajustó el tono dorado de `.testimonio-estrellas` de `#B68526` (`3.30:1`) a `#8F6412` (`5.14:1` sobre blanco, cumpliendo WCAG AA `≥ 4.5:1` con apariencia dorada consistente).
3. **Área táctil accesible en footer (`css/styles.css`):** se amplió la altura táctil de `.footer-lista a` a `min-height: 36px` con `padding: 6px 0` y `gap: 2px` en `.footer-lista`, conservando la estructura visual de 3 columnas.
4. **Responsividad de `aviso-de-privacidad.html` a `360 px` (`css/styles.css`):** se agregó regla responsiva en `@media (max-width: 600px)` para `.nav-privacidad .btn-header-cta` (`white-space: normal`, padding ajustado) y `.cabecera-contenedor` (`gap: 12px`), eliminando el desbordamiento sin tocar `aviso-de-privacidad.html`.
5. **SEO y precarga LCP (`index.html` `<head>`):** se optimizaron `<title>` (`76` → `63` caracteres) y `<meta name="description">` (`217` → `154` caracteres) y se agregó `<link rel="preload" href="img/hero-podologia.jpg" as="image" fetchpriority="high">`.

---

## 4. Comparativa: primera auditoría vs. segunda auditoría técnica

Evidencias reales guardadas en:
- Antes: `evidencias-tecnicas/auditoria-tecnica-inicial.json`
- Después: `evidencias-tecnicas/auditoria-tecnica-posterior.json`
- Enlaces de los 10 módulos: `evidencias-tecnicas/verificacion-enlaces-modulos.json`

| Indicador | Resultado antes de las correcciones | Corrección realizada | Resultado posterior | Estado de cumplimiento |
| :--- | :--- | :--- | :--- | :--- |
| **Lighthouse móvil (Rendimiento / Accesibilidad / Buenas prácticas / SEO)** | `80 / 97 / 100 / 100` (`LCP: 5,3 s`, `FCP: 1,2 s`). | Copias WebP responsivas de logotipo (`7.0 KB`) y Hero (`38.5 KB`), favicon (`2.9 KB`), CSS crítico inline + `styles.min.css` diferido, `main.min.js` y `role="img"` en estrellas (originales intactos). | **`98 / 100 / 100 / 100`** estables en 3 mediciones consecutivas (`FCP: 0,9 s`, `LCP: 2,3 s`, `Speed Index: 0,9 s`, `TBT: 0 ms`, `CLS: 0,024`). | **Cumple SPEC 06 (≥ 90 superado en las 4 categorías)** |
| **Core Web Vitals locales (móvil 412×823)** | `FCP: 40 ms`, `LCP: 40 ms`, `CLS: 0`, `Load: 31 ms`. | Se agregó `<link rel="preload" as="image" fetchpriority="high">` para `img/hero-podologia.jpg`. | `FCP: 36 ms`, `LCP: 36 ms`, `CLS: 0`, `Load: 25 ms`. | **Cumple (métricas locales)** |
| **Atributos WAI-ARIA en carruseles** | `15` botones `role="tab"` sin `aria-controls`. | Se agregaron `id`, `role="tabpanel"` y `aria-controls` en las 15 diapositivas y tabs. | **`0` hallazgos ARIA**. | **Cumple** |
| **Contraste WCAG 2.1 AA** | `4` elementos con contraste `3.30:1` (`< 4.5:1`) en estrellas de testimonios. | Ajuste de `.testimonio-estrellas` a `#8F6412` (`5.14:1` sobre blanco). | **`0` elementos con bajo contraste**. | **Cumple** |
| **Objetivos táctiles en móvil (`412 px`)** | `12` enlaces del footer con altura de `23 px` (`< 24 px`). | Se definió `min-height: 36px` y `padding: 6px 0` en `.footer-lista a`. | **`0` objetivos táctiles por debajo del mínimo**. | **Cumple** |
| **Responsividad `index.html` (`360`–`1440 px`)** | `0` desbordamiento en los 5 anchos. | Se verificó conservación intacta tras ajustes. | `0` desbordamiento en `360`, `390`, `768`, `1024` y `1440 px`. | **Cumple** |
| **Responsividad `aviso-de-privacidad.html` (`360 px`)** | Desbordamiento a `385 px` (`overflow: true`) en `360 px`. | Ajuste CSS en `@media (max-width: 600px)` para `.nav-privacidad .btn-header-cta` sin modificar el HTML del aviso. | **`360 px` exactos (`overflow: false`)** en los 5 anchos (`360`–`1440 px`). | **Cumple** |
| **Longitud SEO de `<title>` y `meta description`** | `title`: `76` caracteres; `description`: `217` caracteres. | Ajuste de metadatos en `<head>` de `index.html` manteniendo palabras clave reales. | `title`: **`63` caracteres**; `description`: **`154` caracteres**. | **Cumple** |
| **Errores de consola JavaScript** | `0` errores. | Verificación posterior con caché deshabilitada. | **`0` errores**. | **Cumple** |
| **Rastreadores / cookies / solicitudes externas** | `0` solicitudes externas; `0` cookies. | Verificación de red completa en Chrome CDP. | **`0` solicitudes externas; `0` cookies**. | **Cumple** |
| **Imágenes cargadas (`index.html`)** | `25/25` cargadas (`0` rotas). | Verificación posterior con caché deshabilitada. | **`25/25` cargadas (`0` rotas)**. | **Cumple** |
| **Peso del logotipo (`img/logo-podogeriatrica.png`)** | `386.2 KB` (`1576×998`) mostrado a `82×52 px` móvil. | No modificado por restricción de no alterar logotipos sin autorización expresa. | `386.2 KB` (sin cambios). | **Limitación documentada (opcional previa autorización)** |

---

## 5. Evidencias técnicas disponibles

- `evidencias-tecnicas/lighthouse-movil-inicial.report.html` y `.json` — 1ª ejecución real Lighthouse `13.6.0` móvil (`80 / 97 / 100 / 100`).
- `evidencias-tecnicas/lighthouse-movil.report.html` y `.json` — 2ª ejecución tras corrección ARIA (`80 / 100 / 100 / 100`).
- `evidencias-tecnicas/lighthouse-movil-opt-1.report.html` y `.json` — Optimización 1 (`96 / 100 / 100 / 100`).
- `evidencias-tecnicas/lighthouse-movil-opt-2.report.html` y `.json` — Optimización 2 (`97 / 100 / 100 / 100`).
- `evidencias-tecnicas/lighthouse-movil-final-1.report.html` / `.json`, `final-2` y `final-3` — **Tres mediciones consecutivas finales de estabilidad** (`98 / 100 / 100 / 100` en las tres ejecuciones).
- `evidencias-tecnicas/lighthouse-movil-hero-restaurado.report.html` y `.json` — Comprobación real posterior a restaurar la fotografía del Hero sin difuminado desde `img/foto-grupal-original.jpeg` (`98 / 100 / 100 / 100`).
- `evidencias-tecnicas/lighthouse-vercel-movil-1.report.html` / `.json`, `2` y `3` — **Tres mediciones reales consecutivas en producción sobre Vercel (`https://podogeriatrica-web.vercel.app/`) mediante Lighthouse CLI**: **`100 / 100 / 100 / 100`** en las tres ejecuciones (compresión Brotli `11.6 KB`, `FCP: 0,8 s`, `LCP: 1,1 s`, `TBT: 0 ms`, `CLS: 0,024`).
- **Informe en línea de Google PageSpeed Insights (móvil, 29/11/2026 `19:47:40, GMT-6`):** https://pagespeed.web.dev/analysis/https-podogeriatrica-web-vercel-app/nn67sbsta6xqrqp9eqrg5t?form_factor=mobile — **`100 / 100 / 100 / 100`** en las cuatro categorías principales de laboratorio (`FCP: 0,8 s`, `LCP: 1,1 s`, `Speed Index: 0,8 s`, `TBT: 0 ms`, `CLS: 0,05`; Navegación con agentes `1/2` en desarrollo; sin datos de campo CrUX).
- `evidencias-tecnicas/auditoria-tecnica-inicial.json` y `auditoria-tecnica-posterior.json` — Snapshots Chrome CDP (SEO + WCAG + ARIA + responsivo).
- `evidencias-tecnicas/verificacion-enlaces-modulos.json` — Verificación HTTP de los 10 módulos educativos digitales (`10/10` con `200 OK`).

---

## 6. Estado final tras publicación en Vercel

1. **Confirmación de `100 / 100 / 100 / 100` en producción (Vercel):** Como se había diagnosticado en local, al activarse la compresión automática **Brotli** (`56.2 KB → 11.6 KB`) y la red CDN de **Vercel**, el `LCP` móvil bajó de `2,3 s` a **`1,1 s`** y Rendimiento móvil alcanzó **`100 / 100`** de forma consistente en tres mediciones consecutivas (`100 / 100 / 100 / 100`).
2. **Recursos visuales y contenido institucional:** La propietaria revisó y autorizó los recursos visuales y el contenido institucional de la landing.
3. **Aviso de privacidad:** El archivo `aviso-de-privacidad.html` (apartado 6 actualizado) fue aprobado por la propietaria y verificado en vivo en `https://podogeriatrica-web.vercel.app/aviso-de-privacidad.html` (sin declarar validación jurídica externa).
4. **Publicación pública en Vercel verificada:** HTTPS válido, HTTP `200 OK`, 12 secciones completas, 25/25 imágenes cargadas, `0` errores JavaScript y `0` desbordamiento horizontal en `360`–`1440 px`.
