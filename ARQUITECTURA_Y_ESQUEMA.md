# Arquitectura Web y Esquema — Origen Travel Colombia

**Marca:** ORIGEN TRAVEL COLOMBIA (`@origentravelcolombia`)  
**Razón Social:** Origen Travel Colombia  
**RNT:** 290417 | **NIT:** 1094894744-1  
**Sede:** Quindío, Colombia (Armenia, Quindío)  
**Dirección:** Tatiana Velásquez y Erika Mejia  
**WhatsApp (temporal):** +57 310 726 9107  
**Correo oficial:** origentravelcolombia@gmail.com  
**Instagram oficial:** https://www.instagram.com/origentravelcolombia/  
**Base Visual:** Manual de Marca & `tamplates.md` (Estilo *Editorial Orgánico & Bienestar Consciente*)

---

## 0. Brief de Lanzamiento y Datos Oficiales (Respuestas de la Dueña)

* **Datos legales (Footer Colombia):**
  * **Razón Social:** Origen Travel Colombia
  * **RNT:** `290417`
  * **NIT:** `1094894744-1`
  * **Ubicación:** Armenia, Quindío, Colombia
* **Canales y mensajes de contacto aprobados:**
  * **Correo:** `origentravelcolombia@gmail.com`
  * **Instagram:** [https://www.instagram.com/origentravelcolombia/](https://www.instagram.com/origentravelcolombia/)
  * **WhatsApp temporal:** `+57 310 726 9107` *(nota: usar esta línea personal mientras se adquiere el celular/número corporativo).*
  * **Mensaje general aprobado:** *"Hola Origen Travel, estoy en la web y me gustaría información y asesoría para viajar a Colombia."*
  * **Mensaje por plan aprobado:** *"Hola Origen Travel, me interesa reservar el plan: [Nombre del Plan]."*
* **Plan estrella de lanzamiento:** Experiencia para conocer el **Quindío de una manera diferente**, enfocada en **mujeres que viajan solas** y **grupos de bienestar**.
* **Banco fotográfico:** Actualmente no cuentan con archivo fotográfico propio. Para el lanzamiento se utiliza fotografía editorial curada guardada en `public/images/`, lista para reemplazarse cuando tengan material propio.
* **Política de testimonios:** No cuentan con reseñas aún. **Recomendación técnica/legal:** NO inventar testimonios (evita riesgos ante la SIC por publicidad engañosa y protege la credibilidad en turismo boutique). El arreglo `TESTIMONIALS` en `src/content/pages.ts` permanece vacío y la sección en Home se oculta automáticamente hasta tener reseñas reales; mientras tanto, ese espacio se cubre con un bloque de confianza y acompañamiento seguro para mujeres viajeras y grupos de bienestar.

---

## 1. Stack Tecnológico y Justificación

| Capa | Tecnología | Justificación para el Proyecto |
| :--- | :--- | :--- |
| **Framework Web** | **Next.js (App Router Estático / SSG) + TypeScript** | Generación estática de altísima velocidad, cero mantenimiento de base de datos, SEO técnico superior y rutas limpias multilingües (`/es` y `/en`). |
| **Estilos & UI** | **Tailwind CSS v4** | Permite bloquear estrictamente los tokens de color y tipografía del Manual de Marca para mantener coherencia editorial en toda la web. |
| **Contenido Estructurado** | **Módulos locales (`src/content/`) + Imágenes locales (`public/images/`)** | Arquitectura estática ultraligera sin CMS externos ni servidores de base de datos; cada sección, destino y experiencia se edita en archivos TypeScript tipados. |
| **Iconografía** | **Lucide React** | Set minimalista ligero acorde a estética editorial. |
| **Conversión** | **WhatsApp Business Links + Resend** | Enlaces dinámicos a WhatsApp con el nombre del plan precargado y envío transaccional de formularios de viaje a la medida. |
| **Hosting & Deploy** | **Vercel / Netlify / Cloudflare / Railway** | Despliegue estático/Node simple y de bajo o nulo costo mensual sin parches ni bases de datos. |

---

## 2. Sistema de Diseño (Manual de Marca)

### Regla de Proporción 70 / 20 / 10
* **70% Lienzo — Blanco Roto (`#F3EFE4`):** Fondo general (`bg-brand-canvas`) que aporta calidez editorial tipo papel natural en reemplazo del blanco puro.
* **20% Estructura — Verde Bosque (`#1E2E15`):** Tipografía principal (`text-brand-forest`), encabezados, degradados del Hero, botones secundarios y *Footer* institucional.
* **10% Acento — Arena (`#B0946B`):** Botones CTA principales (*"Descubre tu origen"*, *"Diseña tu viaje"*), líneas divisorias sutiles, ícono de avión y estados *hover*.

### Tipografía
* **Titulares emocionales:** `Playfair Display` (pesos 400–700, normal e *italic* expresiva para resaltar palabras clave).
* **Navegación, párrafos y fichas:** `Plus Jakarta Sans` (lectura nítida en dispositivos móviles, tablas de precios e itinerarios).

### Logotipo e Isotipo (Semilla Espiral)
* **Navbar sobre Hero:** Logotipo en versión **Negativo** (`#F3EFE4` con acento `#B0946B`).
* **Navbar Sticky (al hacer scroll):** Fondo `#F3EFE4`, borde inferior `#B0946B` y logotipo en versión **Principal / Positivo** (`#1E2E15`).
* **Favicon y Divisores:** Uso del **Isotipo independiente** (semilla con espiral de origen) en pestaña del navegador (`src/app/icon.svg`), separadores de sección (`20px`) y viñetas de itinerario.

### Manifiesto y Concepto Central (`MANUAL DE MARCA ORIGEN TRAVEL COL 2.pdf`)
* **Propósito:** *"NO VENDEMOS SOLO VIAJES, VENDEMOS UNA TRANSFORMACIÓN PERSONAL A TRAVÉS DEL VIAJE, EL VIAJE ES ÚNICAMENTE EL MEDIO."*
* **Cita de marca:** *"Una semilla tiene el potencial de convertirse en un bosque; así mismo, un viaje tiene el potencial de convertirse en un nuevo comienzo."*
* **Simbología:** **Semilla** = origen, vida, crecimiento, transformación y sostenibilidad (el comienzo de la experiencia); **Hoja** = el crecimiento personal.

### Los 6 Pilares Oficiales de «Esencia Origen»
1. Vuelve al origen de la naturaleza.
2. Aporta al medio ambiente con acciones sostenibles.
3. Encuentra bienestar físico y mental.
4. Reconecta consigo misma.
5. Conozca el origen de los sitios que visita.
6. Al terminar el viaje vuelva a su origen reconfortado.

### Reglas Estrictas de Logotipo y Textura (págs. 4–7 del Manual)
* **3 aplicaciones válidas únicamente:** Fondo Policromía, Positivo (fondo claro) y Negativo (fondo `#1E2E15`).
* **Tamaño mínimo digital:** **100 píxeles** de ancho (`35 mm` en impreso).
* **Usos prohibidos:** No usar sobre negro puro, azul o rojo saturado, ni en contorno (*outline*), ni alterar colores o proporciones dentro del área de protección.
* **Textura de apoyo:** Líneas topográficas orgánicas sutiles sobre fondo **Verde Bosque (`#1E2E15`)**.
* **Tipografía del logotipo:** *CF Jack Story Regular* (exclusiva del wordmark `ORIGEN`) + *Calibri* (`TRAVEL COL`). En web editorial se complementa con `Playfair Display` + `Plus Jakarta Sans`.

### Referencia Visual del Hero (pág. 10 del Manual)
* **Titular:** *"Viajes que dejan huella, experiencias que transforman."*
* **Subtítulo oficial:** *"Reconecta con tu esencia, con la naturaleza y con las comunidades locales a través de viajes conscientes y experiencias de bienestar en el corazón de Colombia."*
* **CTA principal:** Botón *"DESCUBRE TU ORIGEN"* en Arena (`#B0946B`).

### Activos Oficiales Integrados
* **Repositorio maestro en `docs/`:**
  * `docs/MANUAL DE MARCA ORIGEN TRAVEL COL 2.pdf`
  * `docs/Kit_Completo_Logotipo_Origen_Travel_Col_HD_Editable/` (`01_Vectores_Editables_SVG/`, `02_Imagenes_HD_PNG/`, `03_Editables_PPTX_y_PDF/`, `04_Piezas_Individuales_PNG/`)
* **Activos listos para web en `public/brand/` y `src/app/`:**
  * `public/brand/logo-positivo.svg`
  * `public/brand/logo-negativo.svg`
  * `public/brand/isotipo-semilla.svg`
  * `src/app/icon.svg` (Favicon automático de Next.js App Router)

---

## 3. Mapa del Sitio y Rutas (`App Router`)

El sitio soporta español (`es`, idioma por defecto) e inglés (`en`) bajo rutas localizadas:

| Ruta | Vista | Contenido y Propósito |
| :--- | :--- | :--- |
| `/[locale]` | **Inicio (Home)** | Hero panorámico editable, *Esencia Origen* (6 pilares de transformación y sostenibilidad), carrusel de *Experiencias Curadas*, *Nuestro Propósito* (Armenia, Quindío), Testimonios reales, Marcas Aliadas y Footer. |
| `/[locale]/experiencias` | **Experiencias / Planes** | Catálogo filtrable por **Tipo** (*Bienestar, Naturaleza, Cultura Local, Sostenibilidad*), **Duración** y **Destino**. |
| `/[locale]/experiencias/[slug]` | **Detalle de Plan** | Galería HD, resumen ejecutivo, duración y nivel de inmersión, tarifa referencial (*"Desde..."* o *"A la medida"*), **itinerario acordeón día a día**, qué incluye / no incluye, recomendaciones y CTA directo a WhatsApp. |
| `/[locale]/destinos` | **Destinos** | Regiones de Colombia (Eje Cafetero / Quindío, Pacífico, Caribe, Amazonía, Andes) con enfoque en turismo receptivo consciente. |
| `/[locale]/sostenibilidad` | **Sostenibilidad y Propósito** | Acciones concretas de conservación, compensación de huella de carbono, turismo regenerativo e impacto en comunidades locales. |
| `/[locale]/nosotros` | **Nosotros** | Historia de Origen Travel Colombia, filosofía de marca y equipo directivo (**Tatiana Velásquez** y **Erika Mejia**). |
| `/[locale]/contacto` | **Contacto** | Formulario de diseño de viaje a la medida, acceso directo a WhatsApp Business y datos de oficina en Armenia, Quindío. |

---

## 4. Organización del Contenido Estático (`src/content/`)

Todos los textos están estructurados en formato bilingüe (`es` / `en`) y tipados en `src/content/types.ts`:

| Archivo | Qué administra |
| :--- | :--- |
| `src/content/site.ts` | Nombre comercial, número de WhatsApp (`573107269107`), mensaje general, teléfono, correo (`origentravelcolombia@gmail.com`), redes (`@origentravelcolombia`), datos legales (**RNT `290417`**, **NIT `1094894744-1`**, Ley 679/2001 y 1336/2009) y SEO global. |
| `src/content/home.ts` | Banner Hero (imagen/video, titular, subtítulo, botón CTA), manifiesto de la semilla, los 6 pilares de *Esencia Origen*, *Nuestro Propósito* y el bloque de confianza para mujeres viajeras. |
| `src/content/destinations.ts` | Lista de destinos de Colombia (`Quindío`, `Bosques de Niebla`, `Salento & Valle de Cocora`) con su región, descripción y fotografía. |
| `src/content/experiences.ts` | Catálogo de planes y experiencias: título, destino, categorías, duración, nivel de inmersión, galería, itinerario día a día, incluye / no incluye, recomendaciones, tarifa base opcional (*"A cotizar a la medida"* si está vacía) y mensaje WhatsApp personalizado. |
| `src/content/pages.ts` | Contenido de **Sostenibilidad** (compromisos y huella de carbono), **Nosotros** (*Tatiana Velásquez* y *Erika Mejia*), **Testimonios reales** (`TESTIMONIALS = []`) y **Marcas Aliadas** (`PARTNERS = []`). |

---

## 5. Estructura de Carpetas del Proyecto

```text
OrigenTravel/
├── .env.example
├── .env.local
├── next.config.ts
├── ARQUITECTURA_Y_ESQUEMA.md
├── TASKS.md
├── tamplates.md
├── public/
│   ├── brand/                        # SVGs oficiales (logo-positivo, logo-negativo, isotipo)
│   └── images/                       # Fotografías HD optimizadas por Next.js a AVIF/WebP
└── src/
    ├── content/                      # Fuente única de contenido estático bilingüe (ES / EN)
    │   ├── types.ts
    │   ├── site.ts
    │   ├── home.ts
    │   ├── destinations.ts
    │   ├── experiences.ts
    │   ├── pages.ts
    │   └── index.ts
    ├── app/
    │   ├── globals.css
    │   ├── icon.svg                  # Favicon oficial Semilla Espiral
    │   ├── layout.tsx
    │   ├── page.tsx                  # Redirige hacia /es
    │   ├── sitemap.ts
    │   ├── robots.ts
    │   ├── api/
    │   │   └── contact/route.ts      # Envío de formulario vía Resend / fallback WhatsApp
    │   └── [locale]/                 # Rutas públicas estáticas (SSG) ES / EN
    ├── components/
    │   ├── analytics/                # GTM / GA4 condicionales
    │   ├── contact/                  # Formulario de contacto validado
    │   ├── experiences/              # ExperienceCard, ExperienceCatalog, ItineraryAccordion
    │   ├── home/                     # Hero, EssencePillars, FeaturedExperiences, Purpose, TrustBanner
    │   ├── layout/                   # Navbar, Footer, WhatsAppFloatingButton
    │   └── ui/                       # BrandLogo, SeedDivider, TopographicPattern, InstagramIcon
    └── lib/
        ├── i18n/                     # Diccionarios UI y helpers ES / EN
        └── whatsapp.ts               # Constructor de enlaces wa.me dinámicos
```

---

## 6. Cómo Actualizar Textos, Fotos y Planes en Minutos

1. **Cambiar una fotografía:** Guarda la nueva imagen en `public/images/` (ej. `public/images/mi-foto.jpg`) y actualiza la ruta `src` en `src/content/home.ts`, `src/content/experiences.ts` o `src/content/destinations.ts`. Next.js la convierte automáticamente a **AVIF / WebP** responsivos al compilar.
2. **Agregar un nuevo plan turístico:** Copia y pega un bloque dentro del arreglo `EXPERIENCES` en `src/content/experiences.ts`, cambia su `slug`, textos (`es` / `en`) e itinerario día a día. Automáticamente aparecerá en el catálogo, filtros, detalle y `sitemap.xml`.
3. **Cambiar el número de WhatsApp o correo:** Actualiza `NEXT_PUBLIC_WHATSAPP_NUMBER` en `.env.local` (y/o `src/content/site.ts`) cuando adquieran la línea corporativa.
4. **Agregar testimonios reales:** Cuando tengan sus primeras reseñas verificadas, agrégalas al arreglo `TESTIMONIALS` en `src/content/pages.ts` y la sección aparecerá en la página de Inicio.
