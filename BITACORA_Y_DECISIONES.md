# BITÁCORA DE TRABAJO Y DECISIONES COMPLEMENTARIAS

- **Proyecto:** Landing institucional PODOGERIÁTRICA Capacitación y Certificaciones (`Podogeriatrica-Web-Clase-Mauricio`).
- **Institución:** Escuela Libre de Negocios.
- **Materia:** Sistemas de Gestión de Contenidos WordPress / Laboratorio de Sitios Web.
- **Profesor:** Mauricio Victoria.
- **Alumna y propietaria:** Anabel Saavedra Rivera.
- **Evaluación:** Segundo parcial.
- **Documentos base conservados intactos:** `CONTEXTO.md`, `specs.md` y `AUDITORIA_INICIAL.md`.

---

## 1. Autorizaciones expresas de la propietaria (29 de noviembre de 2026)

Durante la autorización del Bloque 2, la propietaria **Anabel Saavedra Rivera** confirmó y autorizó explícitamente lo siguiente:

1. Utilizar y publicar las **cinco fotografías originales** de la sección *Nuestra comunidad* (`img/comunidad/comunidad-01-grupo.webp` a `comunidad-05-certificacion.webp`).
2. Publicar los **cuatro testimonios originales** recuperados de `podogeriatrica.com` (*Irán Teran Palomino*, *Luis H. Santos*, *Britany A. Montoya* y *Delia Laguna Vega*).
3. **Conservar visibles los rostros** de las personas fotografiadas.
4. Confirmar que **cuenta con las autorizaciones correspondientes** de las personas que aparecen en las fotografías y testimonios seleccionados.
5. **Difuminar de manera irreversible exclusivamente los datos personales impresos en certificados y documentos oficiales** (nombres completos en certificados, CURP, folios CONOCER, códigos QR y otros datos identificables), conservando fuera del repositorio los archivos originales sin anonimizar.
6. Incorporar la dirección, referencia (`Preparatoria Sinaí`) y enlace definitivo de ubicación de la **Sede Querétaro** (`https://maps.app.goo.gl/mixCuNawUgvRB1iX6`).
7. Integrar el archivo local `aviso-de-privacidad.html` con el texto íntegro proporcionado para su **revisión local** (pendiente de aprobación definitiva; no se declara validación jurídica).
8. **No instalar herramientas de seguimiento ni cookies publicitarias** (sin Google Analytics, Google Ads, Píxel de Meta ni scripts de terceros).

---

## 2. Decisiones complementarias autorizadas al SPEC 03 y conciliación con documentos base

Sin modificar silenciosamente `CONTEXTO.md`, `specs.md` ni `AUDITORIA_INICIAL.md`, se registran las decisiones definitivas aprobadas en el Bloque 2:

| Tema | Referencia en `CONTEXTO.md` / `specs.md` | Decisión definitiva aplicada en Bloque 2 |
| :--- | :--- | :--- |
| **Identidad tipográfica (complemento SPEC 03)** | No se especificaban familias tipográficas concretas en `specs.md`. | Se adopta oficialmente **Montserrat** (Bold 700 para H1/H2; SemiBold 600 para H3, títulos de tarjetas y botones CTA) y **Open Sans** (Regular 400 para cuerpo, testimonios y footer; SemiBold 600 para subtítulos, menú y destacados). Alojamiento local en `fonts/` en formato WOFF2 con `font-display: swap`, respaldo `Arial, sans-serif`, licencias SIL OFL 1.1 incluidas y cero solicitudes externas a Google Fonts. |
| **Logotipo de Red CONOCER** | En el Bloque 1 se reportó su ausencia como archivo independiente. | No se incorpora un logotipo independiente de Red CONOCER, ya que aparece integrado dentro de los cinco flyers definitivos aprobados. |
| **Sede Querétaro (SPEC 01 §9)** | Incluía dirección sin referencia ni enlace de Google Maps. | Se incorpora `Referencia: Preparatoria Sinaí.` y el enlace autorizado `https://maps.app.goo.gl/mixCuNawUgvRB1iX6` abierto en pestaña nueva, sin mapas incrustados. |
| **Aviso de privacidad (SPEC 01 §12)** | Condicionado a existencia de enlace oficial verificable (en `podogeriatrica.com` devolvió 404). | Se crea `aviso-de-privacidad.html` en la raíz del proyecto con el texto íntegro proporcionado para revisión local y enlace desde el footer. |
| **Título Producto 2 (SPEC 01 §5)** | En `specs.md` figuraba con texto *"de siete piezas"*. | Se aplica la redacción definitiva autorizada: *Kit de instrumental podológico (7 piezas de acero inoxidable)* con precio `$1,200.00 MXN`. |
| **Galería *Nuestra comunidad* (SPEC 01 §7)** | El diseño inicial contemplaba 5 fotografías en diseño asimétrico (1 grande + 4 pequeñas). | Por decisión definitiva de la propietaria tras revisión visual en Safari, se sustituyen las 5 fotografías anteriores por **4 fotografías nuevas** (`img/comunidad-nueva/01.jpeg` a `04.jpeg`) optimizadas a WebP en `img/galeria/` dentro de una cuadrícula equilibrada `2×2` que respeta su proporción natural `3:4`. Las 5 fotos anteriores y los 4 originales JPEG se conservan intactos como respaldo y quedan excluidos de Git en `.gitignore`. |
| **Botones sociales Facebook y WhatsApp** | El diseño inicial incluía solo botón flotante de WhatsApp y enlace anterior de Facebook (`18YSdhTH4j`). | Se actualiza el enlace institucional oficial de Facebook a `https://www.facebook.com/share/17yFQtRnDm/`, se añade botón flotante circular de Facebook en esquina inferior izquierda (`#1877F2`, ícono blanco) simétrico al botón flotante de WhatsApp en esquina inferior derecha (`#25D366`, ícono blanco), y se agregan ambos botones circulares en horizontal dentro del footer junto al enlace textual `Síguenos en Facebook`. |

---

## 3. Protección irreversible de datos personales en imágenes (Bloque 2)

Se inspeccionaron visualmente los cinco flyers definitivos, la fotografía del Hero y las cinco fotografías de *Nuestra comunidad*. Se aplicó difuminado irreversible (reducción destructiva + desenfoque gaussiano) exclusivamente sobre datos personales impresos en certificados, manteniendo intactos los rostros, logotipos y textos promocionales:

- `img/comunidad/comunidad-03-alumna-certificada.webp`: nombre completo impreso en certificado, CURP, código QR y Folio CONOCER difuminados.
- `img/comunidad/comunidad-05-certificacion.webp`: nombre completo impreso en certificado, CURP, código QR y Folio CONOCER difuminados.
- `img/flyers/curso-cdmx.webp`: nombre completo impreso en certificado, CURP, código QR y Folio CONOCER difuminados (archivo PNG original conservado en `flyer/Definitivos `, ignorado por `.gitignore`).
- `img/flyers/curso-queretaro.webp`: nombre completo impreso en certificado, CURP, texto bajo fotografía de certificado, ambos códigos QR y Folio CONOCER difuminados (archivo PNG original conservado en `flyer/Definitivos `, ignorado por `.gitignore`).
- `img/flyers/certificacion-ec1417.webp`: borde residual de código QR en el primer certificado difuminado (los cuerpos de los tres certificados ya venían difuminados en el origen).
- `img/flyers/certificacion-ec0616.webp`: certificado de ejemplo sin datos personales reales; sin cambios requeridos.
- `img/flyers/certificacion-ec0669.webp`: no contiene certificado; sin cambios requeridos.
- `img/hero-podologia.jpg`: verificado visualmente; los 11 códigos QR ya se encontraban difuminados desde el commit `9a4dc7a` y los textos diminutos no son legibles.

---

## 4. Bitácora cronológica de trabajo (Segundo parcial — Bloques 1 y 2)

| Fecha | Bloque | Actividad realizada | Herramienta / Medio | Resultado y evidencia verificable |
| :--- | :--- | :--- | :--- | :--- |
| 2026-11-29 | Base documental | Creación de `CONTEXTO.md` (6 secciones obligatorias) y `specs.md` (10 SPECs con ponderación total de 100%). | Editor asistido por agente | Archivos creados en la raíz del repositorio y confirmados en el commit `d18afe2`. |
| 2026-11-29 | Auditoría inicial | Diagnóstico previo sin modificar archivos frente a los 10 SPECs y verificación de activos locales y de `podogeriatrica.com`. | Inspección estática y Git | Documentado y conservado en `AUDITORIA_INICIAL.md`. |
| 2026-11-29 | Bloque 1 | Primer commit académico del segundo parcial (sin `push`). | Git (`git commit`) | Commit `d18afe2` con `CONTEXTO.md`, `specs.md` y `AUDITORIA_INICIAL.md`. |
| 2026-11-29 | Bloque 1 | Conversión optimizada de los 5 flyers definitivos a WebP y recuperación en solo lectura de 3 productos, 10 módulos digitales, 5 fotos de comunidad, 4 testimonios y enlaces oficiales de `https://podogeriatrica.com/`. | Python + Pillow (`WebP`) | 23 imágenes optimizadas (~21.98 MB originales → ~1.25 MB en `img/flyers/`, `img/productos/`, `img/modulos/`, `img/comunidad/`). |
| 2026-11-29 | Bloque 2 | Inspección visual y difuminado irreversible de datos personales en certificados (comunidad y flyers), conservando rostros y logotipos intactos. | Python + Pillow + revisión visual | 5 archivos WebP protegidos (`comunidad-03`, `comunidad-05`, `curso-cdmx`, `curso-queretaro`, `certificacion-ec1417`); `hero-podologia.jpg` verificado. |
| 2026-11-29 | Bloque 2 | Incorporación local de fuentes tipográficas `Montserrat` (600, 700) y `Open Sans` (400, 600) en formato WOFF2 con licencias SIL OFL 1.1. | Descarga oficial `@fontsource` (WOFF2) | 4 archivos WOFF2 (~73 KB totales) y 2 licencias en `fonts/`. Cero llamadas a Google Fonts. |
| 2026-11-29 | Bloque 2 | Implementación integral de las 12 secciones aprobadas en `index.html`, estilos institucionales responsivos en `css/styles.css`, lógica accesible en `js/main.js` y creación de `aviso-de-privacidad.html`. | HTML5, CSS3, JavaScript Vanilla | 12 secciones completas, 2 carruseles manuales independientes sin autoplay, acordeón FAQ accesible, menú móvil, SEO técnico y página de aviso de privacidad para revisión local. |
| 2026-11-29 | Bloque 2 | Verificación preliminar técnica automatizada y levantamiento de servidor HTTP local para revisión visual en Safari. | Python (`http.server`) y auditoría estática/DOM | Validación de 12 secciones, enlaces, fuentes locales, imágenes, JS sin errores, ausencia de rastreadores y servidor local activo (pendiente de revisión visual de la propietaria; sin commit ni push). |
| 2026-11-29 | Revisión visual Bloque 2 (SPEC 08) | Aplicación de las 5 correcciones autorizadas tras la primera revisión visual de la propietaria en Safari (Hero, carrusel de cursos, carrusel de módulos, 4 nuevas fotos de comunidad y botones de Facebook/WhatsApp). | HTML5, CSS3, Python + Pillow (`WebP`), Chrome headless + verificación HTTP | 5 correcciones implementadas y verificadas: 0 errores JS, 0 desbordamiento horizontal (`360`–`1440` px), altura uniforme de `452 px` en todas las tarjetas de ambos carruseles, 4 fotos WebP optimizadas sin metadatos y certificado de foto 03 anonimizado, botones flotantes y de footer alineados. |
| 2026-11-29 | Cierre Bloque 2 | Segunda revisión visual en Safari y aprobación oficial del diseño visual por la propietaria (Anabel Saavedra Rivera). | Safari (macOS) + confirmación expresa | Propietaria confirma que las 5 correcciones quedaron correctamente implementadas y aprueba el diseño visual de la landing. Se autoriza el segundo commit excluyendo `img/galeria/` hasta confirmar expresamente los permisos de uso de las 4 fotografías nuevas. |

---

## 5. Registro de observaciones y correcciones de la revisión visual en Safari (SPEC 08)

| # | Observación detectada en revisión visual | Modificación solicitada por la propietaria | Archivos modificados / creados | Resultado obtenido y evidencia de verificación |
| :--- | :--- | :--- | :--- | :--- |
| **01** | Nota legal sobre acreditación de evaluación recargaba visualmente el bloque del Hero. | Eliminar exclusivamente del Hero la frase sobre acreditación y conservarla en Preguntas Frecuentes, manteniendo equilibrada la composición. | `index.html`, `css/styles.css` | Frase eliminada del Hero y conservada en FAQ #1; composición balanceada verificada visualmente en `1440 px` y `390 px`. |
| **02** | Textos del carrusel de cursos y certificaciones incluían detalles extensos y diferían de la redacción institucional concisa aprobada. | Sustituir los 5 títulos y descripciones por los textos definitivos (conservando códigos `EC1417`, `EC0616` y `EC0669` en etiquetas, centrado vertical y altura homogénea). | `index.html`, `css/styles.css` | Los 5 textos definitivos aplicados sin alterar flyers ni enlaces; altura constante de `452 px` verificada en las 5 diapositivas en escritorio. |
| **03** | Descripciones de los 10 módulos educativos digitales resultaban extensas respecto al formato de tarjeta del carrusel. | Reducir las 10 descripciones a las versiones breves autorizadas, conservando títulos, imágenes, enlaces y centrado vertical. | `index.html`, `css/styles.css` | 10 descripciones breves aplicadas; altura constante de `452 px` verificada en las 10 diapositivas; independencia funcional de ambos carruseles confirmada. |
| **04** | La propietaria proporcionó 4 fotografías nuevas para *Nuestra comunidad* (`img/comunidad-nueva/01.jpeg` a `04.jpeg`) y solicitó distribución `2×2` equilibrada. | Sustituir las 5 fotos anteriores por las 4 nuevas optimizadas a WebP, sin metadatos, conservando rostros, anonimizando certificados y conservando originales/anteriores fuera de Git. | `img/galeria/comunidad-01.webp` a `04.webp`, `index.html`, `css/styles.css`, `.gitignore` | 4 imágenes WebP generadas (`345.9 KB` → `188.8 KB`, 0 etiquetas EXIF); nombre completo, CURP, QR y Folio CONOCER del certificado en `comunidad-03.webp` difuminados de forma irreversible conservando los rostros; cuadrícula `2×2` verificada; `img/comunidad-nueva/` e `img/comunidad/` excluidos en `.gitignore`. **Pendiente confirmación expresa de autorización de uso de estas 4 fotografías nuevas antes de publicar.** |
| **05** | Se requirió actualizar el enlace de Facebook (`17yFQtRnDm`), añadir botón flotante circular de Facebook en esquina inferior izquierda simétrico al de WhatsApp a la derecha, e incorporar ambos botones horizontales en el footer junto a `Síguenos en Facebook`. | Actualizar URL de Facebook, agregar ícono SVG local de Facebook, configurar botones flotantes simétricos (`#1877F2` izquierda y `#25D366` derecha, íconos blancos) y añadir botones horizontales + texto `Síguenos en Facebook` en el footer. | `index.html`, `css/styles.css` | Enlace `https://www.facebook.com/share/17yFQtRnDm/` verificado (`HTTP 200`, referencia a PODOGERIÁTRICA; se solicita además confirmación manual en Safari); 0 referencias al enlace anterior; botones flotantes simétricos (`54×54 px` en escritorio a `22 px` de cada esquina inferior; `48×48 px` en móvil) y botones horizontales en footer verificados en DOM y capturas. |
