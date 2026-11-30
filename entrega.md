# ENTREGA DEL SEGUNDO PARCIAL — LANDING INSTITUCIONAL PODOGERIÁTRICA

## A. Datos de identificación

- **Institución:** Escuela Libre de Negocios
- **Evaluación:** Segundo parcial
- **Materia:** Sistemas de Gestión de Contenidos WordPress / Laboratorio de Sitios Web
- **Profesor:** Mauricio Victoria
- **Alumna:** Anabel Saavedra Rivera
- **Empresa:** PODOGERIÁTRICA Capacitación y Certificaciones
- **Fecha de entrega:** 29 de noviembre de 2026

---

## B. Contexto del proyecto

- **Negocio:** PODOGERIÁTRICA Capacitación y Certificaciones es una institución mexicana especializada en formación presencial en podología, certificación de competencias laborales SEP-CONOCER (`EC1417`, `EC0616` y `EC0669`), comercialización de instrumental podológico y materiales educativos digitales, con presencia en **Ciudad de México** y **Querétaro**.
- **Cliente objetivo:** Mujeres y hombres de 21 a 55 años interesados en aprender podología desde cero, profesionalizarse, generar ingresos o emprender, así como podólogos, auxiliares de enfermería, enfermeros, cuidadores y profesionales de la salud que buscan acreditar sus competencias laborales.
- **Necesidad comercial y objetivo de la landing:** Disponer de una landing institucional clara, rápida, responsiva y accesible enfocada en presentar la oferta educativa, los kits destacados, los módulos descargables, testimonios y sedes, convirtiendo prospectos directamente mediante **WhatsApp** (`55 2316 0570`) y dirigiendo la consulta comercial detallada a la página oficial.
- **Tono de comunicación:** Profesional, institucional, cercano, inspirador, claro y orientado al crecimiento profesional, sin promesas económicas, laborales o académicas garantizadas.
- **Identidad visual y tipográfica:** Azul marino `#12243E`, dorado `#D5AC5C`, blanco `#FFFFFF`, gris azulado claro `#F0F4F8`, rojo institucional como acento, verde WhatsApp `#25D366` y azul Facebook `#1877F2`; fuentes locales WOFF2 **Montserrat** (`600`, `700`) y **Open Sans** (`400`, `600`), logotipo institucional original intacto y cinco flyers definitivos aprobados.
- **Datos reales utilizados:** Domicilios reales en CDMX (Calle Artículo 123 #97, Col. Centro, cerca del Metro Juárez) y Querétaro (Av. Constituyentes Ote. 39, Observatorio, C.P. 76058, referencia Preparatoria Sinaí), precios confirmados de los tres kits destacados (`$430.00`, `$1,200.00` y `$600.00 MXN`), cuatro testimonios originales de `podogeriatrica.com`, correo `podogeriatrica1@gmail.com`, WhatsApp `55 2316 0570` y Facebook oficial.
- **Reglas y separación de entornos:** La landing académica (`https://podogeriatrica-web.vercel.app/`, repositorio `Anabel-37/podogeriatrica-web`) opera de manera totalmente independiente respecto a la tienda y sitio comercial oficial en WordPress (`https://podogeriatrica.com/`), el cual no fue modificado en ninguna etapa del proyecto. No se implementaron carrito de compras, pasarela de pago, cookies publicitarias ni herramientas de seguimiento.
- **Declaración sobre recursos visuales y contenido:** La propietaria revisó y autorizó los recursos visuales y el contenido institucional de la landing. El aviso de privacidad (`aviso-de-privacidad.html`) fue aprobado por la propietaria para su inclusión en esta landing académica (sin declarar validación jurídica externa).

---

## C. Especificaciones del proyecto

El desarrollo se rigió por los documentos normativos conservados en la raíz del repositorio:

- **`CONTEXTO.md`:** contiene las seis secciones obligatorias (Negocio, Cliente, Tono, Diseño, Datos reales y Reglas).
- **`specs.md`:** define los diez criterios de evaluación del segundo parcial, sus ponderaciones (suma exacta `100%`) y las condiciones de «Qué cambia» y «Listo cuando»:

| SPEC | Criterio | Ponderación | Condición principal de cumplimiento |
| :---: | :--- | :---: | :--- |
| **01** | Estructura y jerarquía semántica | 12% | 12 secciones semánticas, único `H1`, jerarquía `H2`/`H3`, menú funcional y contenido alineado a `CONTEXTO.md`. |
| **02** | Llamados a la acción | 8% | WhatsApp como canal principal, botones verificados, enlaces oficiales activos y sin carrito de compras. |
| **03** | Diseño e identidad visual | 15% | Paleta, tipografía institucional, 5 flyers definitivos, logotipo original sin deformar y aprobación visual. |
| **04** | Diseño responsivo | 10% | Verificado en `360`, `390`, `768`, `1024` y `1440 px` sin desbordamiento horizontal ni contenido cortado. |
| **05** | SEO | 15% | Metadatos completos, `es-MX`, `canonical`, Open Graph, `alt` descriptivos, sin enlaces rotos ni Schema inventado. |
| **06** | Rendimiento y accesibilidad | 8% | Lighthouse móvil `≥ 90` en rendimiento y `≥ 90` en accesibilidad, teclado, contraste y evidencias reales. |
| **07** | Veracidad de información | 12% | Datos, precios, sedes, enlaces y testimonios reales y autorizados sin información ficticia. |
| **08** | Proceso de trabajo con el agente | 10% | Documentación completa, auditorías, correcciones, ≥ 4 commits reales, `entrega.md` y publicación en Vercel. |
| **09** | Argumento de negocio | 5% | Argumento exacto de 3 oraciones que justifique HTML/CSS/JS frente a WordPress aprobado por la propietaria. |
| **10** | Bitácora del proyecto | 5% | Registro cronológico real coincidente con archivos, resultados y commits del repositorio. |

---

## D. Proceso de trabajo con el agente

El proyecto se ejecutó en cuatro bloques controlados mediante trabajo iterativo con el agente de inteligencia artificial y validación continua de la propietaria:

1. **Planificación y diagnóstico (Bloque 1):** Se redactaron `CONTEXTO.md` y `specs.md`, se ejecutó una auditoría inicial sin modificar archivos (`AUDITORIA_INICIAL.md`), se realizó el primer commit base (`d18afe2`) y se recuperaron en solo lectura los recursos oficiales de `podogeriatrica.com` junto con los 5 flyers definitivos en WebP.
2. **Implementación y revisiones visuales (Bloque 2):** Se alojaron localmente las fuentes WOFF2 `Montserrat` y `Open Sans`, se implementaron las 12 secciones en `index.html`, `css/styles.css` y `js/main.js`, y se integró `aviso-de-privacidad.html`. Tras la primera revisión visual de la propietaria en Safari, se aplicaron cinco correcciones puntuales (Hero, textos del carrusel de cursos, descripciones breves de módulos, 4 fotografías en cuadrícula `2×2` y botones flotantes/footer de Facebook y WhatsApp). Tras la segunda revisión en Safari, la propietaria aprobó el diseño visual y se ejecutó el segundo commit (`084d8bb`).
3. **Verificación técnica sin cambios, correcciones y Lighthouse (Bloque 3):** Se corrió una primera auditoría técnica real sin modificar archivos (detectando 15 tabs ARIA sin `aria-controls`, 4 alertas de contraste en estrellas, 12 áreas táctiles de `23 px` en footer, desbordamiento a `385 px` en `aviso-de-privacidad.html` a `360 px` y longitudes SEO de `title`/`description`), se corrigieron todos los hallazgos sin alterar el diseño y se validó con una segunda auditoría. Posteriormente, tras instalar Node.js `v26.13.1` y npm `11.20.0`, se ejecutó Lighthouse `13.6.0` móvil (`80 / 97 / 100 / 100`), se corrigió `aria-prohibited-attr` (`100` en Accesibilidad) y se aplicó optimización no destructiva de imágenes WebP (`<picture>`/`srcset`), CSS crítico inline + minificación CSS/JS, elevando Rendimiento de `80` a **`98 / 100`** de forma estable en tres corridas consecutivas. Finalmente se restauró la fotografía del Hero sin difuminado desde el original local y se reconfirmó Lighthouse móvil en `98 / 100 / 100 / 100`.
4. **Cierre académico, publicación y validación pública (Bloque 4):** Se actualizó el apartado 6 de `aviso-de-privacidad.html`, se excluyeron originales locales en `.gitignore`, se verificó la seguridad del repositorio, se ejecutaron el tercer commit (`f83ecdb`) y el cuarto commit de versión aprobada (`6fc20e9`), se realizó `git push origin main` con despliegue automático en **Vercel**, se validó en vivo la landing pública (`https://podogeriatrica-web.vercel.app/`) y se ejecutaron tres mediciones reales de Lighthouse móvil sobre la URL pública confirmando **`100 / 100 / 100 / 100`**, cerrando la documentación con el quinto commit de validación.

---

## E. Resultados reales de Lighthouse móvil (`13.6.0`)

Orden de categorías reportadas: **Rendimiento / Accesibilidad / Buenas prácticas / SEO** (mediciones ejecutadas en modalidad móvil con Google Chrome Headless sin modificar las condiciones de simulación):

| Etapa de auditoría | Entorno | Rendimiento | Accesibilidad | Buenas prácticas | SEO | Métricas clave | Informe de respaldo |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **Auditoría inicial** | Local | 80 | 97 | 100 | 100 | FCP `1,2 s` · LCP `5,3 s` · TBT `0 ms` · CLS `0,024` | `evidencias-tecnicas/lighthouse-movil-inicial.report.{html,json}` |
| **Segunda auditoría (tras ARIA)** | Local | 80 | **100** | **100** | **100** | FCP `1,4 s` · LCP `5,3 s` · TBT `0 ms` · CLS `0` | `evidencias-tecnicas/lighthouse-movil.report.{html,json}` |
| **Optimización 1 (WebP + Critical CSS)** | Local | 96 | **100** | **100** | **100** | FCP `1,1 s` · LCP `2,9 s` · TBT `0 ms` · CLS `0` | `evidencias-tecnicas/lighthouse-movil-opt-1.report.{html,json}` |
| **Optimización 2 (`hero-700w` + CSS)** | Local | 97 | **100** | **100** | **100** | FCP `1,1 s` · LCP `2,5 s` · TBT `0 ms` · CLS `0,024` | `evidencias-tecnicas/lighthouse-movil-opt-2.report.{html,json}` |
| **Mediciones finales locales (3/3)** | Local | **98** | **100** | **100** | **100** | FCP `0,9 s` · LCP `2,3 s` · SI `0,9 s` · TBT `0 ms` · CLS `0,024` | `evidencias-tecnicas/lighthouse-movil-final-{1,2,3}.report.{html,json}` |
| **Post-restauración del Hero** | Local | **98** | **100** | **100** | **100** | FCP `0,9 s` · LCP `2,3 s` · SI `0,9 s` · TBT `0 ms` · CLS `0,024` | `evidencias-tecnicas/lighthouse-movil-hero-restaurado.report.{html,json}` |
| **Producción Vercel — Medición 1** | **Vercel** | **100** | **100** | **100** | **100** | FCP `0,9 s` · LCP `1,9 s` · SI `0,9 s` · TBT `10 ms` · CLS `0,025` | `evidencias-tecnicas/lighthouse-vercel-movil-1.report.{html,json}` |
| **Producción Vercel — Medición 2** | **Vercel** | **100** | **100** | **100** | **100** | FCP `0,8 s` · LCP `1,1 s` · SI `0,8 s` · TBT `0 ms` · CLS `0,024` | `evidencias-tecnicas/lighthouse-vercel-movil-2.report.{html,json}` |
| **Producción Vercel — Medición 3** | **Vercel** | **100** | **100** | **100** | **100** | FCP `0,8 s` · LCP `1,1 s` · SI `0,8 s` · TBT `0 ms` · CLS `0,024` | `evidencias-tecnicas/lighthouse-vercel-movil-3.report.{html,json}` |

> **Comparación local vs. producción (Vercel):** En local (`python3 -m http.server`, sin compresión HTTP), el HTML de `56.2 KB` dejó Rendimiento en `98 / 100` (`LCP: 2,3 s`). En **Vercel**, la compresión automática **Brotli** redujo el documento a **`11.6 KB`**, logrando **`100 / 100 / 100 / 100`** en las tres mediciones consecutivas con `FCP: 0,8 s` y `LCP: 1,1 s`.

Detalle completo de diagnósticos y comparativas en `AUDITORIA_TECNICA.md`.

---

## F. Historial real de Git (Segundo parcial — rama `main`)

| # | Hash real | Mensaje del commit | Propósito dentro del segundo parcial |
| :---: | :--- | :--- | :--- |
| **1** | `d18afe2` | `Documentar contexto, especificaciones y auditoría inicial del segundo parcial` | Base normativa (`CONTEXTO.md`, `specs.md`) y diagnóstico previo (`AUDITORIA_INICIAL.md`). |
| **2** | `084d8bb` | `Implementar landing institucional y correcciones aprobadas en revisión visual` | Implementación integral de las 12 secciones, fuentes locales WOFF2, flyers/productos/módulos en WebP, aviso de privacidad y las 5 correcciones visuales aprobadas en Safari. |
| **3** | `f83ecdb` | `Optimizar rendimiento móvil, integrar recursos aprobados y actualizar aviso de privacidad` | Copias WebP responsivas de logotipo y Hero sin difuminado, 4 fotos aprobadas en `img/galeria/`, CSS crítico y archivos minificados, actualización del apartado 6 del aviso de privacidad, `.gitignore` y evidencias reales de auditoría técnica y Lighthouse local. |
| **4** | `6fc20e9` | `Documentar entrega del segundo parcial y nota de versión final aprobada` | Integración de `AUDITORIA_FINAL.md`, actualización de `BITACORA_Y_DECISIONES.md` y documento `entrega.md` con nota de versión aprobada (publicado en GitHub y desplegado en Vercel). |
| **5** | *(verificable en `git log` tras el cierre)* | `Validar publicación en Vercel y cerrar documentación del segundo parcial` | Incorporación de las 3 auditorías públicas de Lighthouse sobre Vercel (`100 / 100 / 100 / 100`) y cierre definitivo de `AUDITORIA_FINAL.md`, `AUDITORIA_TECNICA.md`, `BITACORA_Y_DECISIONES.md` y `entrega.md`. |

---

## G. Argumento de negocio (SPEC 09)

Para la landing académica de PODOGERIÁTRICA se eligió HTML, CSS y JavaScript porque permiten controlar directamente el diseño, el rendimiento y la experiencia del usuario, facilitando la conversión de prospectos mediante WhatsApp. WordPress resulta más conveniente para la operación de la página comercial, donde se requiere administrar contenidos, productos y funcionalidades comerciales de manera continua. Por ello, mantener una landing académica independiente permite demostrar las competencias técnicas adquiridas sin interferir con la operación del sitio comercial de la empresa.

---

## H. Bitácora cronológica de trabajo (SPEC 10)

Síntesis de las actividades efectivamente ejecutadas el 29 de noviembre de 2026 (registro detallado disponible en `BITACORA_Y_DECISIONES.md`):

1. **Base documental y auditoría inicial:** redacción de `CONTEXTO.md`, `specs.md` y `AUDITORIA_INICIAL.md`; primer commit (`d18afe2`).
2. **Obtención y preparación de activos:** optimización a WebP de 5 flyers definitivos y recuperación verificada de productos, módulos, testimonios y enlaces oficiales desde `podogeriatrica.com`.
3. **Implementación y revisiones visuales en Safari:** incorporación de fuentes locales `Montserrat` y `Open Sans`, maquetación de las 12 secciones y `aviso-de-privacidad.html`, ejecución de las 5 correcciones visuales solicitadas por la propietaria y segundo commit (`084d8bb`).
4. **Auditoría técnica, Lighthouse y optimización (`80 → 98`):** corrección de hallazgos ARIA/WCAG/SEO/responsividad, instalación de Node.js `v26.13.1` y npm `11.20.0`, ejecuciones reales de Lighthouse `13.6.0` móvil, optimización no destructiva de logotipo/Hero/CSS/JS, 3 corridas finales de estabilidad (`98 / 100 / 100 / 100`), restauración sin difuminado de las fotografías aprobadas y reverificación (`98 / 100 / 100 / 100`).
5. **Cierre documental, publicación y validación pública en Vercel:** actualización del apartado 6 de `aviso-de-privacidad.html`, limpieza de `.gitignore`, tercer commit (`f83ecdb`), redacción de `AUDITORIA_FINAL.md` y `entrega.md`, cuarto commit (`6fc20e9`), `git push origin main`, validación en vivo sobre `https://podogeriatrica-web.vercel.app/` (HTTPS, Brotli `11.6 KB`, 12 secciones, 25/25 imágenes y `0` errores), tres mediciones reales de Lighthouse público (`100 / 100 / 100 / 100`) y quinto commit de cierre.

---

## I. Matriz definitiva de cumplimiento de los diez SPECS (`100%`)

| SPEC | Criterio | Ponderación | Estado | Evidencia principal | Pendientes reales |
| :---: | :--- | :---: | :---: | :--- | :--- |
| 01 | Estructura y jerarquía semántica | 12% | **Cumple** | `index.html`, `AUDITORIA_FINAL.md` | Ninguno |
| 02 | Llamados a la acción | 8% | **Cumple** | `index.html`, `verificacion-enlaces-modulos.json`, validación en Vercel | Ninguno |
| 03 | Diseño e identidad visual | 15% | **Cumple** | `css/styles.css`, `fonts/`, aprobación visual en Safari | Ninguno |
| 04 | Diseño responsivo | 10% | **Cumple** | Verificación `360`–`1440 px` local y en Vercel (`0` overflow) | Ninguno |
| 05 | SEO | 15% | **Cumple** | Lighthouse SEO `100 / 100` en Vercel, `index.html` | Ninguno |
| 06 | Rendimiento y accesibilidad | 8% | **Cumple** | Lighthouse móvil en Vercel **`100 / 100`** y **`100 / 100`** (3/3) | Ninguno |
| 07 | Veracidad de información | 12% | **Cumple** | `CONTEXTO.md`, `aviso-de-privacidad.html`, autorización propietaria | Ninguno |
| 08 | Proceso de trabajo con el agente | 10% | **Cumple** | 5 commits reales, auditorías, `entrega.md`, publicación verificada en Vercel | Ninguno |
| 09 | Argumento de negocio | 5% | **Cumple** | Sección G de `entrega.md` (3 oraciones exactas) | Ninguno |
| 10 | Bitácora del proyecto | 5% | **Cumple** | `BITACORA_Y_DECISIONES.md` y sección H | Ninguno |

---

## J. Nota de entrega

**Estimado profesor Mauricio Victoria:**

Por medio de la presente hago entrega de la versión final publicada y verificada de la landing institucional académica de **PODOGERIÁTRICA Capacitación y Certificaciones**, correspondiente a la evaluación del segundo parcial de la materia *Sistemas de Gestión de Contenidos WordPress / Laboratorio de Sitios Web*.

El proyecto se desarrolló con HTML5 semántico, CSS3 puro y JavaScript Vanilla bajo un flujo documentado de trabajo asistido por agente de inteligencia artificial: diagnóstico inicial sin modificaciones, definición de contexto y especificaciones verificables, implementación de las doce secciones aprobadas, ciclos de revisión visual en Safari, auditorías técnicas objetivas, correcciones puntuales y optimización de rendimiento respaldada por mediciones reales de Lighthouse `13.6.0` móvil, logrando en producción sobre **Vercel** **`100 / 100` en Rendimiento, `100 / 100` en Accesibilidad, `100 / 100` en Buenas prácticas y `100 / 100` en SEO** en tres ejecuciones consecutivas (`FCP: 0,8 s`, `LCP: 1,1 s`, `TBT: 0 ms`, `CLS: 0,024`).

La propietaria revisó y autorizó los recursos visuales y el contenido institucional de la landing, así como la versión definitiva de diseño, funcionalidad y aviso de privacidad, manteniendo intacta y separada la operación comercial del sitio en WordPress (`podogeriatrica.com`). La versión final se encuentra publicada, verificada y accesible en Vercel y GitHub.

Atentamente,  
**Anabel Saavedra Rivera**  
Escuela Libre de Negocios · 29 de noviembre de 2026

---

## K. Enlaces definitivos de entrega (verificados en vivo)

- **Landing académica publicada en Vercel:** https://podogeriatrica-web.vercel.app/ *(verificada `200 OK`, HTTPS válido, Brotli `11.6 KB`, Lighthouse móvil `100 / 100 / 100 / 100`)*
- **Aviso de privacidad publicado:** https://podogeriatrica-web.vercel.app/aviso-de-privacidad.html *(verificado `200 OK`)*
- **Repositorio GitHub:** https://github.com/Anabel-37/podogeriatrica-web
- **Documento de entrega en GitHub:** https://github.com/Anabel-37/podogeriatrica-web/blob/main/entrega.md
