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

## E. Resultados reales de Lighthouse móvil (`13.6.0`) y Google PageSpeed Insights

### E.1. Auditorías con Lighthouse CLI (`13.6.0`, ejecución local vía Chrome Headless)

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

### E.2. Evaluación adicional con Google PageSpeed Insights (servicio web oficial — móvil)

Como evidencia adicional e independiente a las tres auditorías ejecutadas con **Lighthouse CLI local** contra la URL de Vercel, la alumna realizó personalmente una evaluación a través del servicio web oficial de **Google PageSpeed Insights** (infraestructura remota de Google):

- **URL evaluada:** https://podogeriatrica-web.vercel.app/
- **Fecha y hora del informe:** 29 de noviembre de 2026 · `19:47:40, GMT-6`
- **Modalidad y entorno:** Dispositivos móviles · Lighthouse `13.6.0` · Moto G Power emulado · Red 4G lenta
- **Enlace directo al informe:** https://pagespeed.web.dev/analysis/https-podogeriatrica-web-vercel-app/nn67sbsta6xqrqp9eqrg5t?form_factor=mobile
- **Respaldo:** Capturas de pantalla verificadas por la alumna y enlace público directo.

| Metodología de evaluación | Rendimiento | Accesibilidad | Recomendaciones / Buenas prácticas | SEO | FCP | LCP | Speed Index | TBT | CLS |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Lighthouse CLI `13.6.0` (3 corridas sobre Vercel, ejecución local)** | **100** | **100** | **100** | **100** | `0,8 s` | `1,1 s` | `0,8 s` | `0 ms` | `0,024` |
| **Google PageSpeed Insights web (`19:47:40, GMT-6`, infraestructura Google)** | **100** | **100** | **100** | **100** | `0,8 s` | `1,1 s` | `0,8 s` | `0 ms` | `0,05` |

- **Distinción metodológica:** Las tres pruebas de la sección E.1 se ejecutaron desde línea de comandos (`npx lighthouse`) con Google Chrome Headless local contra `https://podogeriatrica-web.vercel.app/`; la evaluación de la sección E.2 corresponde a **Google PageSpeed Insights**, ejecutada externamente desde los servidores de Google en dispositivo móvil emulado (Moto G Power, red 4G lenta).
- **Categorías principales de laboratorio:** Las cuatro categorías principales (**Rendimiento, Accesibilidad, Recomendaciones y SEO**) alcanzaron **`100 / 100`** en las pruebas de laboratorio.
- **Observaciones adicionales registradas (sin modificaciones técnicas derivadas):**
  - **Navegación con agentes:** `1/2`, categoría adicional en desarrollo dentro de Google PageSpeed Insights.
  - **Datos de campo de usuarios reales (CrUX):** ausentes por tratarse de una landing académica recién publicada sin volumen suficiente de visitas históricas registradas por Chrome.

Detalle completo de diagnósticos y comparativas en `AUDITORIA_TECNICA.md`.

---

## F. Historial real de Git (Segundo parcial — rama `main`)

| # | Hash real | Mensaje del commit | Propósito dentro del segundo parcial |
| :---: | :--- | :--- | :--- |
| **1** | `d18afe2` | `Documentar contexto, especificaciones y auditoría inicial del segundo parcial` | Base normativa (`CONTEXTO.md`, `specs.md`) y diagnóstico previo (`AUDITORIA_INICIAL.md`). |
| **2** | `084d8bb` | `Implementar landing institucional y correcciones aprobadas en revisión visual` | Implementación integral de las 12 secciones, fuentes locales WOFF2, flyers/productos/módulos en WebP, aviso de privacidad y las 5 correcciones visuales aprobadas en Safari. |
| **3** | `f83ecdb` | `Optimizar rendimiento móvil, integrar recursos aprobados y actualizar aviso de privacidad` | Copias WebP responsivas de logotipo y Hero sin difuminado, 4 fotos aprobadas en `img/galeria/`, CSS crítico y archivos minificados, actualización del apartado 6 del aviso de privacidad, `.gitignore` y evidencias reales de auditoría técnica y Lighthouse local. |
| **4** | `6fc20e9` | `Documentar entrega del segundo parcial y nota de versión final aprobada` | Integración de `AUDITORIA_FINAL.md`, actualización de `BITACORA_Y_DECISIONES.md` y documento `entrega.md` con nota de versión aprobada (publicado en GitHub y desplegado en Vercel). |
| **5** | `8de9f41` | `Validar publicación en Vercel y cerrar documentación del segundo parcial` | Incorporación de las 3 auditorías públicas de Lighthouse CLI sobre Vercel (`100 / 100 / 100 / 100`) y actualización de `AUDITORIA_FINAL.md`, `AUDITORIA_TECNICA.md`, `BITACORA_Y_DECISIONES.md` y `entrega.md`. |
| **6** | *(se genera al confirmar este complemento documental; verificable en `git log`)* | `Completar anexos de entrega y evidencias de Google PageSpeed Insights según rúbrica` | Incorporación de resultados de Google PageSpeed Insights (`100 / 100 / 100 / 100`) y de los Anexos A (`CONTEXTO.md`), B (`specs.md`) y C (`git --no-pager log`) dentro de `entrega.md`, sin modificar archivos de diseño ni funcionalidad. |

La salida íntegra del comando `git --no-pager log` con el historial completo del repositorio (incluyendo los commits del primer y segundo parcial hasta `8de9f41`) se encuentra incorporada en el **Anexo C**.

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
5. **Cierre documental, publicación y validación pública en Vercel:** actualización del apartado 6 de `aviso-de-privacidad.html`, limpieza de `.gitignore`, tercer commit (`f83ecdb`), redacción de `AUDITORIA_FINAL.md` y `entrega.md`, cuarto commit (`6fc20e9`), `git push origin main`, validación en vivo sobre `https://podogeriatrica-web.vercel.app/` (HTTPS, Brotli `11.6 KB`, 12 secciones, 25/25 imágenes y `0` errores), tres mediciones reales de Lighthouse CLI público (`100 / 100 / 100 / 100`) y quinto commit (`8de9f41`).
6. **Complemento documental definitivo (Google PageSpeed Insights y Anexos A, B y C):** evaluación personal de la alumna mediante Google PageSpeed Insights (`29/11/2026`, `19:47:40, GMT-6`, móvil, **`100 / 100 / 100 / 100`** en las cuatro categorías principales de laboratorio), incorporación de sus evidencias y enlace directo en la documentación técnica y adición íntegra de `CONTEXTO.md` (Anexo A), `specs.md` (Anexo B) y `git --no-pager log` (Anexo C) en `entrega.md` para cumplimiento literal de la rúbrica, cerrando con el sexto commit exclusivamente documental.

---

## I. Matriz definitiva de cumplimiento de los diez SPECS (`100%`)

| SPEC | Criterio | Ponderación | Estado | Evidencia principal | Pendientes reales |
| :---: | :--- | :---: | :---: | :--- | :--- |
| 01 | Estructura y jerarquía semántica | 12% | **Cumple** | `index.html`, `AUDITORIA_FINAL.md` | Ninguno |
| 02 | Llamados a la acción | 8% | **Cumple** | `index.html`, `verificacion-enlaces-modulos.json`, validación en Vercel | Ninguno |
| 03 | Diseño e identidad visual | 15% | **Cumple** | `css/styles.css`, `fonts/`, aprobación visual en Safari | Ninguno |
| 04 | Diseño responsivo | 10% | **Cumple** | Verificación `360`–`1440 px` local y en Vercel (`0` overflow) | Ninguno |
| 05 | SEO | 15% | **Cumple** | Lighthouse SEO `100 / 100` en Vercel, `index.html` | Ninguno |
| 06 | Rendimiento y accesibilidad | 8% | **Cumple** | Lighthouse CLI móvil en Vercel **`100 / 100`** (3/3) + Google PageSpeed Insights móvil **`100 / 100 / 100 / 100`** | Ninguno |
| 07 | Veracidad de información | 12% | **Cumple** | `CONTEXTO.md`, `aviso-de-privacidad.html`, autorización propietaria | Ninguno |
| 08 | Proceso de trabajo con el agente | 10% | **Cumple** | Historial completo en Git (`Anexo C`), auditorías, `entrega.md` con Anexos A/B/C, publicación verificada en Vercel | Ninguno |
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

- **Landing académica publicada en Vercel:** https://podogeriatrica-web.vercel.app/ *(verificada `200 OK`, HTTPS válido, Brotli `11.6 KB`, Lighthouse CLI móvil `100 / 100 / 100 / 100` y Google PageSpeed Insights móvil `100 / 100 / 100 / 100`)*
- **Informe directo de Google PageSpeed Insights (móvil):** https://pagespeed.web.dev/analysis/https-podogeriatrica-web-vercel-app/nn67sbsta6xqrqp9eqrg5t?form_factor=mobile *(29 de noviembre de 2026, `19:47:40, GMT-6`)*
- **Aviso de privacidad publicado:** https://podogeriatrica-web.vercel.app/aviso-de-privacidad.html *(verificado `200 OK`)*
- **Repositorio GitHub:** https://github.com/Anabel-37/podogeriatrica-web
- **Documento de entrega en GitHub:** https://github.com/Anabel-37/podogeriatrica-web/blob/main/entrega.md

---

## Anexo A. Contexto completo

*Transcripción íntegra y literal del archivo `CONTEXTO.md` conservado sin modificaciones en la raíz del repositorio.*

# CONTEXTO — PODOGERIÁTRICA Capacitación y Certificaciones

## 1. NEGOCIO

PODOGERIÁTRICA Capacitación y Certificaciones es una institución especializada en formación presencial en podología, certificación de competencias laborales, comercialización de instrumental podológico y materiales educativos digitales.

Cuenta con dos sedes: Ciudad de México y Querétaro.

Su propuesta de valor se basa en el conocimiento que genera oportunidades de crecimiento profesional, laboral y económico.

Su diferenciador estratégico es un modelo educativo integral y escalable con presencia multisede.

## 2. CLIENTE

Mujeres y hombres de 21 a 55 años interesados en aprender podología, desarrollar competencias laborales, profesionalizarse, generar ingresos o emprender.

También se dirige a podólogos, auxiliares de enfermería, enfermeros, cuidadores y profesionales del área de la salud interesados en acreditar sus competencias laborales.

## 3. TONO

- Profesional.
- Institucional.
- Cercano.
- Inspirador.
- Claro y accesible.
- Orientado al crecimiento profesional.
- Sin promesas económicas, laborales o académicas garantizadas.

La comunicación debe transmitir confianza, conocimiento, acompañamiento y transformación.

## 4. DISEÑO

Identidad visual aprobada:

- Azul marino: `#12243E`.
- Dorado: `#D5AC5C`.
- Blanco: `#FFFFFF`.
- Gris azulado claro: `#F0F4F8`.
- Rojo institucional como acento gráfico.
- Verde para los llamados a la acción de WhatsApp.

Diseño limpio, elegante, profesional y responsivo.

Utilizar tarjetas blancas con esquinas redondeadas, iconografía uniforme, espacios equilibrados y jerarquía visual clara.

Utilizar exclusivamente los logotipos institucionales originales, sin deformarlos ni regenerarlos.

La landing tendrá doce secciones:

1. Header.
2. Hero.
3. Propuesta de valor: Conocimiento que genera oportunidades.
4. Carrusel de cursos y certificaciones.
5. Productos destacados.
6. Módulos educativos digitales.
7. Nuestra comunidad.
8. Testimonios de egresados.
9. Nuestras sedes.
10. Preguntas frecuentes.
11. Llamado a la acción final.
12. Footer.

## 5. DATOS REALES

- **Nombre institucional:** PODOGERIÁTRICA Capacitación y Certificaciones.
- **Directora General:** Anabel Saavedra Rivera.
- **Página oficial:** https://podogeriatrica.com/
- **Landing académica:** https://podogeriatrica-web.vercel.app/
- **WhatsApp institucional:** 55 2316 0570.
- **Correo electrónico:** podogeriatrica1@gmail.com.

**Sede Ciudad de México:**  
Calle Artículo 123 #97, Col. Centro, Alcaldía Cuauhtémoc, Ciudad de México. Cerca del Metro Juárez.

**Sede Querétaro:**  
Av. Constituyentes Ote. 39, Observatorio, C.P. 76058, Santiago de Querétaro, Qro.

**Oferta educativa:**

- Curso presencial de podología en CDMX.
- Curso presencial de podología en Querétaro.
- Duración del curso: siete meses.
- Certificación EC1417: Prestación de servicio auxiliar de quiropodia.
- Certificación EC0616: Prestación de servicios auxiliares de enfermería en cuidados básicos y orientación a personas en unidades de atención médica.
- Certificación EC0669: Cuidado básico de la persona adulta mayor en domicilio.

La obtención de las certificaciones está sujeta al cumplimiento de los requisitos y a la acreditación del proceso de evaluación correspondiente.

**Productos destacados:**

- Kit de lavado y desinfección para instrumental: $430 MXN.
- Kit de instrumental podológico de siete piezas de acero inoxidable: $1,200 MXN.
- Kit de fresas y lijas para podología: $600 MXN.

**Módulos educativos digitales:** diez módulos disponibles en el catálogo de la página oficial.

Las fotografías, descripciones comerciales, enlaces de productos y testimonios existentes deberán recuperarse de la página oficial y verificarse antes de incorporarlos.

## 6. REGLAS

- No inventar información, precios, testimonios, estadísticas, acreditaciones ni domicilios.
- No garantizar resultados económicos ni laborales.
- No modificar los textos y diseños aprobados sin autorización.
- No utilizar flyers anteriores en sustitución de los cinco flyers definitivos aprobados.
- No incorporar fechas ni precios en los flyers educativos.
- No implementar carrito de compras ni pasarela de pago en esta landing académica.
- Los botones de productos y módulos digitales deberán dirigir a las fichas correspondientes de la página oficial, previa verificación.
- WhatsApp será el principal canal de conversión.
- Los carruseles deberán contar con navegación manual y no tendrán reproducción automática.
- Priorizar accesibilidad, SEO, rendimiento y diseño responsivo.
- Optimizar las imágenes en formato WebP cuando resulte apropiado.
- Proteger los datos personales y códigos QR de los certificados.
- Verificar las autorizaciones de fotografías y testimonios antes de su publicación.
- No publicar credenciales ni información confidencial.
- Respetar la rúbrica del segundo parcial del profesor Mauricio Victoria.
- Documentar los cambios reales mediante Git.
- No inventar evidencias de cumplimiento.

---

## Anexo B. SPECS completos

*Transcripción íntegra y literal del archivo `specs.md` conservado sin modificaciones en la raíz del repositorio, incluyendo los diez SPECS, sus ponderaciones originales (`12%`, `8%`, `15%`, `10%`, `15%`, `8%`, `12%`, `10%`, `5%`, `5%`; total `100%`), todos los apartados de «Qué cambia» y las condiciones de «Listo cuando».*

> **Nota sobre decisiones visuales posteriores:** Las decisiones visuales y ajustes posteriores autorizados por la propietaria durante el desarrollo y las revisiones en Safari (tales como la adopción tipográfica local WOFF2, la distribución `2×2` de las cuatro fotografías aprobadas en *Nuestra comunidad*, la conservación sin difuminado de las fotografías aprobadas, la incorporación del enlace y botones de Facebook, la actualización del apartado 6 del aviso de privacidad y el uso de copias WebP responsivas sin alterar archivos originales) se encuentran documentados cronológicamente en `BITACORA_Y_DECISIONES.md` sin alterar los criterios originales de `specs.md`.

# ESPECIFICACIONES DEL PROYECTO

- **Proyecto:** Landing institucional PODOGERIÁTRICA Capacitación y Certificaciones.
- **Materia:** Sistemas de Gestión de Contenidos WordPress / Laboratorio de Sitios Web.
- **Profesor:** Mauricio Victoria.
- **Alumna:** Anabel Saavedra Rivera.
- **Evaluación:** Segundo parcial.
- **Referencia obligatoria:** `CONTEXTO.md`.
- **Objetivo:** Desarrollar una landing institucional funcional, responsiva, accesible y optimizada, respetando la información real del negocio y documentando el proceso de desarrollo asistido por agentes de inteligencia artificial.

---

## SPEC 01 — Estructura y jerarquía de contenido (12%)

**Qué cambia:**

Organizar la landing utilizando HTML semántico y las siguientes doce secciones aprobadas:

1. **HEADER**
   - Logotipo institucional original.
   - Menú: Curso, Certificaciones, Productos, Sedes, Preguntas y Contacto.
   - Botón verde para solicitar informes por WhatsApp.
   - Sin carrito de compras.

2. **HERO**
   - Textos aprobados:
     - PODOGERIÁTRICA Capacitación y Certificaciones.
     - Curso Presencial de Podología.
     - Formación y Certificación Oficial SEP-CONOCER.
     - Aprende Podología desde cero, profesionalízate y obtén tu Certificación EC1417.
   - Mostrar tres indicadores centrados:
     - Duración: 7 meses.
     - Certificación EC1417.
     - CDMX y Querétaro.
   - Botón dorado `VER SERVICIOS` y botón circular verde de WhatsApp.
   - Conservar la fotografía real de egresados del proyecto existente, protegiendo los códigos QR y datos personales de los certificados.

3. **PROPUESTA DE VALOR**
   - Título: `Conocimiento que genera oportunidades`.
   - Subtítulo: `Desarrolla habilidades en podología para acceder a nuevas oportunidades laborales.`
   - Seis tarjetas:
     - **Material educativo digital:** Recibe archivos PDF en cada clase y refuerza tu aprendizaje.
     - **Prácticas en asilos:** Adquiere experiencia real en la atención podológica del adulto mayor.
     - **Múltiples certificaciones:** Amplía tus competencias con los estándares EC1417, EC0616 y EC0669.
     - **Material y equipo:** Adquiere tu instrumental y materiales para tu práctica podológica.
     - **Bolsa de trabajo:** Conoce nuevas oportunidades de desarrollo e incorporación laboral.
     - **Talleres de actualización:** Continúa tu formación, domina nuevas técnicas y amplía tus servicios podológicos.

4. **CURSOS Y CERTIFICACIONES**
   - Título: `Nuestros cursos y certificaciones`.
   - Subtítulo: `Capacítate, profesionalízate y amplía tus competencias.`
   - Carrusel manual con cinco flyers definitivos aprobados:
     - Curso presencial de podología CDMX.
     - Curso presencial de podología Querétaro.
     - Certificación EC1417.
     - Certificación EC0616.
     - Certificación EC0669.
   - Fondo azul marino, tarjeta blanca, flyer a la izquierda, descripción y botón dorado `VER DETALLES` a la derecha.
   - Flechas e indicadores funcionales. Sin reproducción automática.
   - Eliminar las secciones anteriores de ruta formativa y orientación extensa EC1417 que queden duplicadas por el nuevo carrusel.

5. **PRODUCTOS DESTACADOS**
   - Subtítulo: `Instrumental y materiales para tu práctica podológica.`
   - Tres tarjetas con fotografías originales de `podogeriatrica.com`:
     - Kit de lavado y desinfección para instrumental: `$430.00 MXN`.
     - Kit de instrumental podológico de siete piezas de acero inoxidable: `$1,200.00 MXN`.
     - Kit de fresas y lijas para podología: `$600.00 MXN`.
   - Botones dorados `VER DETALLES` vinculados a las fichas oficiales correspondientes.
   - No implementar carrito ni pasarela de pago.

6. **MÓDULOS EDUCATIVOS DIGITALES**
   - Subtítulo: `Fortalece tus conocimientos y continúa tu formación profesional.`
   - Carrusel de los diez módulos descargables existentes en `podogeriatrica.com`.
   - Recuperar títulos, fotografías, descripciones y enlaces originales. No inventar contenidos.
   - Conservar el diseño del carrusel de cursos y certificaciones.

7. **NUESTRA COMUNIDAD**
   - Subtítulo: `Experiencias reales de aprendizaje y crecimiento profesional.`
   - Galería de cinco fotografías originales de alumnos, egresados y prácticas.
   - Una fotografía grande a la izquierda y cuatro pequeñas a la derecha.
   - Verificar autorización y privacidad antes de publicar.

8. **TESTIMONIOS**
   - Título: `Lo que dicen nuestros egresados`.
   - Conservar los cuatro testimonios existentes de la página oficial, previa confirmación de su autenticidad y autorización.
   - Tarjetas blancas, acentos dorados y diseño responsivo.
   - No inventar nombres, declaraciones, fotografías ni valoraciones.

9. **NUESTRAS SEDES**
   - Subtítulo: `Formación presencial cerca de ti.`
   - **CDMX:** Calle Artículo 123 #97, Col. Centro, Alcaldía Cuauhtémoc, Ciudad de México. Cerca del Metro Juárez.
   - **Querétaro:** Av. Constituyentes Ote. 39, Observatorio, C.P. 76058, Santiago de Querétaro, Qro.
   - Dos tarjetas con botones `VER UBICACIÓN` y enlaces de mapas previamente verificados.

10. **PREGUNTAS FRECUENTES**
    - Título: `Resolvemos tus dudas`.
    - Subtítulo: `Todo lo que necesitas saber para iniciar tu camino profesional.`
    - Implementar acordeón accesible y funcional con estas preguntas y respuestas:
      - **¿Las certificaciones tienen validez oficial?**  
        Las certificaciones de competencia laboral SEP-CONOCER tienen validez oficial en México y se obtienen al acreditar el proceso de evaluación correspondiente.
      - **¿Necesito experiencia previa?**  
        No necesitas experiencia previa para ingresar al curso presencial de podología. Nuestra formación comienza desde cero.
      - **¿Cuánto dura el curso de podología?**  
        Tiene una duración de siete meses.
      - **¿Dónde están ubicados?**  
        Contamos con sedes en Ciudad de México y Querétaro.
      - **¿Cuáles son las formas de pago?**  
        Solicita información sobre las opciones de pago disponibles a través de nuestro WhatsApp institucional.
      - **¿Realizan prácticas con pacientes?**  
        Sí. Nuestra formación incluye prácticas presenciales progresivas y supervisadas.
      - **¿Cómo puedo inscribirme?**  
        Comunícate con nosotros por WhatsApp para conocer los requisitos y grupos disponibles.
    - No implementar buscador de preguntas.

11. **LLAMADO A LA ACCIÓN FINAL**
    - Título: `Tu futuro profesional comienza aquí`.
    - Subtítulo: `Aprende, profesionalízate y transforma tu futuro.`
    - Texto: `Conoce nuestros cursos y certificaciones y da el siguiente paso en tu formación profesional.`
    - Botón verde `SOLICITAR INFORMES POR WHATSAPP`.

12. **FOOTER**
    - Logotipo institucional original.
    - Descripción: `Formación presencial en podología y certificación de competencias laborales.`
    - Enlaces rápidos.
    - Sedes CDMX y Querétaro.
    - WhatsApp `55 2316 0570`.
    - Correo `podogeriatrica1@gmail.com`.
    - Página oficial `podogeriatrica.com`.
    - Facebook institucional, previa verificación del enlace.
    - Aviso de privacidad, si existe un enlace oficial verificable.
    - Derechos reservados `2026`.

**Listo cuando:**

- Existen las doce secciones aprobadas.
- Se utiliza un único `H1` y una jerarquía coherente de `H2` y `H3`.
- Se emplean etiquetas semánticas `header`, `nav`, `main`, `section` y `footer`.
- No existen secciones duplicadas.
- Todos los enlaces del menú funcionan.
- El contenido coincide con `CONTEXTO.md`.

---

## SPEC 02 — Llamados a la acción (8%)

**Qué cambia:**

- WhatsApp como canal principal de conversión.
- Utilizar `https://wa.me/525523160570`.
- Botones verdes para WhatsApp.
- Botones dorados `VER SERVICIOS` y `VER DETALLES`.
- Vincular cada producto y módulo con su ficha oficial correspondiente.
- Verificar el destino de cada botón.
- No implementar carrito ni pagos.

**Listo cuando:**

- Todos los CTA son visibles, comprensibles y funcionales.
- WhatsApp dirige al número institucional correcto.
- No existen botones decorativos sin funcionalidad ni enlaces rotos.
- La navegación funciona en dispositivos móviles y computadoras.

---

## SPEC 03 — Diseño visual e identidad institucional (15%)

**Qué cambia:**

Aplicar la identidad aprobada:

- Azul marino `#12243E`.
- Dorado `#D5AC5C`.
- Blanco `#FFFFFF`.
- Gris azulado claro `#F0F4F8`.
- Rojo institucional como acento.
- Verde para WhatsApp.

Mantener uniformidad tipográfica, jerarquía visual, espaciado, tarjetas, iconografía y botones.

Utilizar los cinco flyers definitivos proporcionados por la propietaria.

Utilizar logotipos originales sin regenerarlos, deformarlos ni modificar sus proporciones.

**Listo cuando:**

- Las doce secciones presentan una identidad visual consistente.
- Los textos son legibles.
- Las imágenes conservan sus proporciones.
- No existen superposiciones, recortes inadecuados ni desalineaciones.
- La propietaria aprueba visualmente la versión final.

---

## SPEC 04 — Diseño responsivo (10%)

**Qué cambia:**

Implementar diseño adaptable mediante CSS flexible, Grid, Flexbox y media queries.

- Menú móvil funcional.
- Hero apilado en pantallas pequeñas.
- Tarjetas adaptables.
- Carruseles con imagen y descripción apiladas en móvil.
- Galería responsiva.
- Botones accesibles mediante interacción táctil.

**Listo cuando:**

- Se verifica el sitio en anchos de `360`, `390`, `768`, `1024` y `1440` píxeles.
- No existe desplazamiento horizontal involuntario.
- No hay contenido cortado ni superpuesto.
- Todos los controles funcionan en pantallas pequeñas.

---

## SPEC 05 — SEO técnico básico (15%)

**Qué cambia:**

- Configurar `title` descriptivo.
- Crear `meta description` coherente con el negocio.
- Configurar idioma español de México (`es-MX`).
- Incorporar `viewport`.
- Establecer jerarquía semántica de encabezados.
- Agregar textos alternativos descriptivos a imágenes informativas.
- Configurar metadatos Open Graph.
- Revisar indexabilidad.
- Configurar `canonical` coherente con la URL académica publicada (`https://podogeriatrica-web.vercel.app/`).
- Evitar datos estructurados, valoraciones o acreditaciones no verificadas.

**Listo cuando:**

- Los metadatos están presentes y son correctos.
- Existe un solo `H1`.
- Las imágenes informativas tienen `alt` adecuado.
- No existen enlaces internos rotos.
- Se documenta el resultado real de la auditoría SEO.

---

## SPEC 06 — Rendimiento y accesibilidad (8%)

**Qué cambia:**

- Optimizar imágenes en WebP cuando resulte apropiado.
- Guardar los recursos visuales localmente.
- Evitar dependencias innecesarias.
- Aplicar `lazy loading` a imágenes fuera de la primera pantalla.
- Reservar dimensiones de imágenes para reducir desplazamientos de contenido.
- Verificar contraste de colores.
- Incorporar navegación mediante teclado y foco visible.
- Implementar carruseles y acordeones accesibles.
- Evitar reproducción automática.

**Listo cuando:**

- Lighthouse en modalidad móvil reporta como objetivo un mínimo de `90` en rendimiento y `90` en accesibilidad.
- Se documentan las puntuaciones realmente obtenidas.
- Las funcionalidades principales operan mediante teclado.
- No existen errores críticos de accesibilidad.
- Se registran las limitaciones pendientes si no se alcanza la puntuación requerida.

---

## SPEC 07 — Veracidad de la información (12%)

**Qué cambia:**

Utilizar `CONTEXTO.md`, los datos confirmados por la propietaria y los recursos originales de `podogeriatrica.com`.

- No inventar precios.
- No inventar testimonios.
- No inventar cifras de alumnos, porcentajes ni resultados.
- No garantizar empleo o ingresos.
- No afirmar validez internacional de certificaciones sin respaldo verificable.
- Aclarar que la certificación depende de acreditar el proceso de evaluación.
- Proteger los datos personales de alumnos y pacientes.
- Verificar fotografías, códigos QR y autorizaciones.

**Listo cuando:**

- Todos los datos comerciales coinciden con las fuentes autorizadas.
- Los domicilios y medios de contacto son correctos.
- Las afirmaciones institucionales pueden sustentarse.
- No existe información ficticia presentada como real.
- Las imágenes y testimonios cuentan con autorización para publicación.

---

## SPEC 08 — Proceso de trabajo con el agente (10%)

**Qué cambia:**

Documentar el proceso de desarrollo asistido mediante:

- `CONTEXTO.md` con las seis secciones obligatorias.
- `specs.md` con los diez criterios.
- Auditoría inicial sin modificar archivos.
- Implementación de modificaciones autorizadas.
- Verificación posterior.
- Corrección documentada de los hallazgos reales.
- Historial de Git.
- Nota de versión aprobada.
- Documento `entrega.md`.

**Listo cuando:**

- Existen los archivos de contexto y especificaciones.
- La auditoría inicial está documentada.
- Existe evidencia de verificación y corrección posterior.
- Se registran al menos cuatro commits reales y significativos del proceso.
- Uno de los commits incluye la nota de versión aprobada.
- La landing está publicada y accesible mediante Vercel.
- No se fabrican evidencias ni se simulan commits.

---

## SPEC 09 — Argumento de negocio (5%)

**Qué cambia:**

Incorporar en `entrega.md` un argumento de exactamente tres oraciones que justifique la elección de HTML, CSS y JavaScript frente a WordPress para este proyecto académico.

Considerar:

- Objetivo comercial de la landing.
- Rendimiento, simplicidad y control técnico.
- Ventajas de WordPress para administrar el catálogo comercial existente.

**Listo cuando:**

- El argumento contiene exactamente tres oraciones.
- Explica la decisión tecnológica desde una perspectiva de negocio.
- Reconoce las ventajas y limitaciones de ambas alternativas.
- La propietaria aprueba el texto final.

---

## SPEC 10 — Bitácora de trabajo (5%)

**Qué cambia:**

Registrar cronológicamente las actividades reales del proyecto:

- Diagnóstico inicial.
- Revisión de la landing.
- Aprobación de contenido y diseño.
- Creación de contexto y especificaciones.
- Auditoría.
- Implementación.
- Verificación técnica.
- Correcciones.
- Commits.
- Publicación.
- Aprobación final.

Registrar fecha, actividad, herramienta, resultado y evidencia disponible.

**Listo cuando:**

- La bitácora documenta el trabajo efectivamente realizado.
- Coincide con los archivos, resultados y commits reales.
- No contiene actividades inventadas.
- Se incorpora al documento `entrega.md`.

---

# CONTROL DE EVALUACIÓN

| SPEC | Criterio | Ponderación |
| :--- | :--- | :---: |
| SPEC 01 | Estructura y jerarquía de contenido | 12% |
| SPEC 02 | Llamados a la acción | 8% |
| SPEC 03 | Diseño visual e identidad institucional | 15% |
| SPEC 04 | Diseño responsivo | 10% |
| SPEC 05 | SEO técnico básico | 15% |
| SPEC 06 | Rendimiento y accesibilidad | 8% |
| SPEC 07 | Veracidad de la información | 12% |
| SPEC 08 | Proceso de trabajo con el agente | 10% |
| SPEC 09 | Argumento de negocio | 5% |
| SPEC 10 | Bitácora de trabajo | 5% |
| **Total** | **Ponderación total** | **100%** |

---

## Anexo C. Historial completo de Git

*Salida íntegra y real del comando `git --no-pager log` obtenida el **29 de noviembre de 2026 a las 19:53, GMT-6**, en el punto del historial correspondiente a `HEAD -> main, origin/main` en el commit `8de9f41334996c8159105d61b1d2c1a48ac3bc93` (`Validar publicación en Vercel y cerrar documentación del segundo parcial`), incluyendo todos los commits del repositorio (primer y segundo parcial).*

> **Nota sobre el sexto commit documental:** El nuevo commit exclusivamente documental (*«Completar anexos de entrega y evidencias de Google PageSpeed Insights según rúbrica»*) se genera posteriormente a la obtención de esta salida, por lo que no se incluye un hash inventado ni autorreferencial dentro de este bloque; dicho commit queda registrado en el historial oficial de Git al momento de confirmarse y publicarse en `main`.

```text
commit 8de9f41334996c8159105d61b1d2c1a48ac3bc93
Author: Anabel <360442890+Anabel-37@users.noreply.github.com>
Date:   Sun Nov 29 19:26:02 2026 -0600

    Validar publicación en Vercel y cerrar documentación del segundo parcial

commit 6fc20e917025759971256eda88c47a971e925000
Author: Anabel <360442890+Anabel-37@users.noreply.github.com>
Date:   Sun Nov 29 19:05:37 2026 -0600

    Documentar entrega del segundo parcial y nota de versión final aprobada

commit f83ecdbcbc51912f2b8b28847d7428199867d1a9
Author: Anabel <360442890+Anabel-37@users.noreply.github.com>
Date:   Sun Nov 29 19:03:19 2026 -0600

    Optimizar rendimiento móvil, integrar recursos aprobados y actualizar aviso de privacidad

commit 084d8bb66fd943b847d808c6b87cf5228d2dcae3
Author: Anabel <360442890+Anabel-37@users.noreply.github.com>
Date:   Sun Nov 29 17:22:38 2026 -0600

    Implementar landing institucional y correcciones aprobadas en revisión visual

commit d18afe23f08a9fa2bcc99be0f1ea568cc8bb7846
Author: Anabel <360442890+Anabel-37@users.noreply.github.com>
Date:   Sun Nov 29 14:54:37 2026 -0600

    Documentar contexto, especificaciones y auditoría inicial del segundo parcial

commit 33d089cb64263063068b0308812fa74254ca2850
Author: Anabel <360442890+Anabel-37@users.noreply.github.com>
Date:   Fri Nov 27 18:03:41 2026 -0600

    Actualizar README con despliegue automático en Vercel y URL pública

commit 8f3297833124a48521f68601a213e5804d083a82
Author: Anabel <360442890+Anabel-37@users.noreply.github.com>
Date:   Tue Nov 24 20:22:56 2026 -0600

    Ignorar carpeta y archivos originales de fotos y logotipo en .gitignore

commit f55d54e9c7d1225d5659461ed10ef5e0b9f14423
Author: Anabel <360442890+Anabel-37@users.noreply.github.com>
Date:   Tue Nov 24 20:05:34 2026 -0600

    Integrar logotipo oficial de PODOGERIÁTRICA en el header y favicon

commit 9a4dc7a5c6a5d5a6dfae03b7419bc872ae27abe6
Author: Anabel <360442890+Anabel-37@users.noreply.github.com>
Date:   Tue Nov 24 20:00:29 2026 -0600

    Reorganizar header y hero con foto de egresados optimizada, sección Qué incluye y botón oficial de WhatsApp

commit 27f285765f70a5aac12d4f9e71f9cb29cf693bb2
Author: Anabel <360442890+Anabel-37@users.noreply.github.com>
Date:   Tue Nov 24 19:09:32 2026 -0600

    Integrar logotipo oficial de WhatsApp SVG y botón flotante circular accesible

commit f16c927917e26053773b531506acb4663516700d
Author: Anabel <360442890+Anabel-37@users.noreply.github.com>
Date:   Tue Nov 24 17:26:26 2026 -0600

    Publicación inicial del sitio web PODOGERIÁTRICA
```
