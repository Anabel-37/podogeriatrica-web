# AUDITORÍA INICIAL DEL PROYECTO

- **Proyecto:** Landing institucional PODOGERIÁTRICA Capacitación y Certificaciones.
- **Materia:** Sistemas de Gestión de Contenidos WordPress / Laboratorio de Sitios Web.
- **Profesor:** Mauricio Victoria.
- **Alumna:** Anabel Saavedra Rivera.
- **Fecha de auditoría:** 29 de noviembre de 2026.
- **Tipo de auditoría:** Diagnóstico previo a la implementación (solo lectura, sin modificar archivos).
- **Documentos de referencia:** `CONTEXTO.md` y `specs.md`.

---

## 1. Validación de Documentos Base

- **`CONTEXTO.md`:** Contiene las **6 secciones obligatorias** (`1. NEGOCIO`, `2. CLIENTE`, `3. TONO`, `4. DISEÑO`, `5. DATOS REALES`, `6. REGLAS`).
- **`specs.md`:** Contiene los **10 criterios de evaluación** (`SPEC 01` a `SPEC 10`), cada uno con sus bloques **`Qué cambia`** (10/10) y **`Listo cuando`** (10/10).
- **Ponderación total:** `12% + 8% + 15% + 10% + 15% + 8% + 12% + 10% + 5% + 5% = 100%`.

---

## 2. Inventario Inicial de Código y Activos

### Archivos de la landing antes de la implementación
- `index.html` — `1,130` líneas (`9` secciones: `#inicio`, `#que-incluye`, `#programas`, `#certificacion`, `#catalogo`, `#diferenciadores`, `#sedes`, `#preguntas-frecuentes`, `#contacto`).
- `css/styles.css` — `1,566` líneas (paleta anterior `#142D52`, `#D6AE61`, `#00A6B2`, `#57368C`, `#F7F9FC`, `#EEF3F8`; media queries `1024px`, `1040px`, `768px`).
- `js/main.js` — `274` líneas (menú móvil, filtros de catálogo, cotizador, acordeón de 5 FAQ y formulario hacia WhatsApp; sin carruseles).
- `README.md` — documenta publicación automática en Vercel (`https://podogeriatrica-web.vercel.app/`).

### Flyers definitivos encontrados en `flyer/Definitivos `
*(Carpeta creada manualmente con espacio final; `flyer/` ignorada en `.gitignore`.)*

| Flyer requerido (`specs.md`) | Archivo exacto encontrado | Formato y dimensiones | Peso original |
| :--- | :--- | :---: | :---: |
| Curso presencial de podología CDMX | `Flyer CDMX LANDIG .png` | PNG `1254×1254` | `1,858.7 KB` |
| Curso presencial de podología Querétaro | `FLYER QRO LANDING .png` | PNG `1254×1254` | `1,937.1 KB` |
| Certificación EC1417 | `Flyer EC1417 LANDING .png` | PNG `1254×1254` | `1,802.8 KB` |
| Certificación EC0616 | `FLYER EC0616 LANDING .png` | PNG `1254×1254` | `1,876.3 KB` |
| Certificación EC0669 | `FLYER EC0669 LANDING .png` | PNG `1254×1254` | `2,143.3 KB` |

### Logotipos oficiales y fotografía del Hero
- **Fotografía del Hero:** `img/hero-podologia.jpg` (`JPEG`, `1200×900 px`, `191.1 KB`, orilla derecha recortada y 11 códigos QR difuminados por privacidad).
- **Logotipo oficial PODOGERIÁTRICA:** `img/logo-podogeriatrica.png` (`PNG` RGBA transparente, `1576×998 px`, `386.1 KB`) y copia original en `logo podogeriatrica /LOGO PODOGERIATRICA TRANSPARENTE .m.png` (ignorada en `.gitignore`).
- **Logotipo oficial Red CONOCER:** Pendiente de localizar/verificar al momento de la auditoría inicial.
- **Ícono oficial WhatsApp:** Sprite SVG oficial (`Simple Icons`) integrado en `index.html`.

---

## 3. Evaluación Frente a los Diez SPECS

| Número de SPEC | Criterio | Ponderación | Estado | Evidencia encontrada | Modificaciones necesarias |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **SPEC 01** | Estructura y jerarquía de contenido | 12% | Cumple parcialmente | HTML semántico (`header`, `nav`, `main`, `section`, `footer`) y 1 solo `H1`, pero solo existen 9 secciones de la versión previa. Faltan: Propuesta de valor (6 tarjetas), Carrusel de 5 flyers, 3 Productos destacados con precios reales, Carrusel de 10 módulos digitales, Galería Nuestra comunidad (5 fotos), Testimonios (4), domicilios exactos en Sedes, 7 FAQ aprobadas, CTA final dedicado y Footer actualizado (correo, `podogeriatrica.com`, Facebook, `2026`, logo). Header tiene 5 enlaces (falta `Productos` y `Certificaciones` está en singular). Existen secciones anteriores duplicadas y barra cotizadora. | Reestructurar `index.html` a las 12 secciones aprobadas, actualizar menú y textos exactos del Hero, eliminar secciones duplicadas y retirar el cotizador. |
| **SPEC 02** | Llamados a la acción | 8% | Cumple parcialmente | 16 enlaces a `https://wa.me/525523160570` con ícono oficial y botón flotante circular; sin pasarela de pago. Persiste cotizador (`#barra-cotizacion`) y faltan CTAs dorados `VER SERVICIOS`, `VER DETALLES` vinculados a fichas oficiales de `podogeriatrica.com`, `VER UBICACIÓN` y CTA final `SOLICITAR INFORMES POR WHATSAPP`. | Sustituir CTAs anteriores por los aprobados, enlazar productos y módulos a sus URLs verificadas de `podogeriatrica.com`, retirar cotizador y validar todos los enlaces. |
| **SPEC 03** | Diseño visual e identidad institucional | 15% | Cumple parcialmente | Logotipo original y foto Hero conservan proporciones; WhatsApp usa `#25D366`. La paleta actual (`#142D52`, `#D6AE61`, `#F7F9FC`, `#EEF3F8`, `#00A6B2`, `#57368C`) difiere de la aprobada (`#12243E`, `#D5AC5C`, `#FFFFFF`, `#F0F4F8`, rojo institucional y verde WhatsApp). Faltan los 5 flyers y componentes de carrusel, galería y testimonios. | Migrar variables `:root` en `css/styles.css` a la paleta oficial aprobada, unificar tarjetas blancas redondeadas e iconografía, e integrar los 5 flyers definitivos. |
| **SPEC 04** | Diseño responsivo | 10% | Cumple parcialmente | Flexbox, Grid, menú móvil y breakpoints (`1040px`, `1024px`, `768px`) implementados sobre la versión anterior de 9 secciones; aún sin verificación en `360`, `390`, `768`, `1024` y `1440 px` para las 12 secciones nuevas. | Adaptar CSS responsivo de las 12 secciones (carruseles apilados y galería 1+4 en móvil) y validar sin overflow en los 5 anchos solicitados. |
| **SPEC 05** | SEO técnico básico | 15% | Cumple parcialmente | Presentes `lang="es-MX"`, `viewport`, `title`, `meta description`, `robots`, 1 `H1`, `alt` en las 2 imágenes actuales y 4 etiquetas `og:*`. Faltan `canonical` (`https://podogeriatrica-web.vercel.app/`), `og:url`, `og:image`; `title`/`description` omiten `EC0616` y `EC0669`; falta revisar JSON-LD y documentar auditoría SEO final. | Agregar `canonical`, `og:url`, `og:image`, actualizar `title` y `meta description`, asegurar `alt` en todas las imágenes nuevas, limpiar JSON-LD y documentar auditoría SEO real. |
| **SPEC 06** | Rendimiento y accesibilidad | 8% | Cumple parcialmente | Sin frameworks pesados; `skip-link`, `:focus-visible`, cierre con `Escape` y FAQ con `aria-expanded`. Sin imágenes WebP (`0`), sin `loading="lazy"` (`0`), logo de `386 KB`, 5 flyers PNG de `~9.6 MB`, falta `prefers-reduced-motion`, `aria-controls` en FAQ, carruseles accesibles por teclado sin autoplay y medición real de Lighthouse móvil (`≥ 90`). | Generar copias WebP optimizadas con `width`/`height` y `loading="lazy"` fuera del Hero, optimizar peso del logo, construir carruseles manuales accesibles sin autoplay, verificar contrastes y documentar Lighthouse móvil real. |
| **SPEC 07** | Veracidad de la información | 12% | Cumple parcialmente | Sin testimonios inventados ni promesas económicas; `55 2316 0570` correcto y 11 QR difuminados en `hero-podologia.jpg`. Faltan datos reales de `CONTEXTO.md`: domicilios completos de CDMX y Querétaro, correo `podogeriatrica1@gmail.com`, `podogeriatrica.com`, `EC0616`, `EC0669`, precios reales de los 3 kits (`$430`, `$1,200`, `$600` MXN) y activos verificados de `podogeriatrica.com`. | Incorporar todos los datos reales de `CONTEXTO.md` y recuperar/verificar desde `podogeriatrica.com` productos, módulos, comunidad, testimonios y enlaces oficiales con autorización de la propietaria. |
| **SPEC 08** | Proceso de trabajo con el agente | 10% | Cumple parcialmente | Existen `CONTEXTO.md`, `specs.md`, auditoría inicial, 6 commits reales en Git y publicación activa en Vercel (`https://podogeriatrica-web.vercel.app/`). Faltan commit documental, implementación, verificación posterior con correcciones, nota de versión aprobada y `entrega.md`. | Ejecutar por bloques con commits significativos reales, verificación/corrección documentada, nota de versión aprobada y creación de `entrega.md`. |
| **SPEC 09** | Argumento de negocio | 5% | No cumple | No existe todavía `entrega.md` ni el argumento de exactamente 3 oraciones (HTML/CSS/JS vs. WordPress) aprobado por la propietaria. | Redactar argumento de 3 oraciones, someterlo a aprobación de la propietaria e incluirlo en `entrega.md`. |
| **SPEC 10** | Bitácora de trabajo | 5% | No cumple | No existe todavía `entrega.md` ni la bitácora cronológica consolidada. | Documentar cronológicamente todas las actividades reales con fecha, herramienta, resultado y evidencia verificable en `entrega.md`. |

---

## 4. Recursos Pendientes de Recuperación desde `https://podogeriatrica.com/`

1. **3 Productos destacados** (fotografías originales, descripciones comerciales y enlaces oficiales):
   - Kit de lavado y desinfección para instrumental (`$430.00 MXN`).
   - Kit de instrumental podológico de siete piezas de acero inoxidable (`$1,200.00 MXN`).
   - Kit de fresas y lijas para podología (`$600.00 MXN`).
2. **10 Módulos educativos digitales** (títulos, imágenes originales, descripciones y enlaces oficiales).
3. **5 Fotografías de Nuestra comunidad** (1 principal + 4 secundarias con verificación de privacidad y autorización).
4. **4 Testimonios existentes** de egresados (verificando autenticidad y autorización).
5. **Enlaces oficiales:** Google Maps (CDMX y Querétaro), Facebook institucional y Aviso de privacidad (si existe enlace verificable).

---

## 5. Estado del Repositorio al Momento de la Auditoría Inicial

- **Rama actual:** `main` (sincronizada con `origin/main` en el commit `33d089c`).
- **Archivos sin seguimiento antes del commit documental:** `CONTEXTO.md`, `specs.md`.
- **Commits previos reales (6):**
  - `33d089c` Actualizar README con despliegue automático en Vercel y URL pública
  - `8f32978` Ignorar carpeta y archivos originales de fotos y logotipo en .gitignore
  - `f55d54e` Integrar logotipo oficial de PODOGERIÁTRICA en el header y favicon
  - `9a4dc7a` Reorganizar header y hero con foto de egresados optimizada, sección Qué incluye y botón oficial de WhatsApp
  - `27f2857` Integrar logotipo oficial de WhatsApp SVG y botón flotante circular accesible
  - `f16c927` Publicación inicial del sitio web PODOGERIÁTRICA
