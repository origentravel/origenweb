# Plan de Tareas por Pasos — Origen Travel Colombia (Sitio Estático)

Hoja de ruta de la plataforma web estática (SSG) de **Origen Travel Colombia** con **Next.js App Router + TypeScript + Tailwind CSS v4 + Datos estructurados en `src/content/`**.

---

## Fase 0: Entorno, Dependencias y Diseño Base
- [x] **0.1 Inicializar proyecto Next.js + TypeScript + Tailwind CSS v4**
  - *Archivos:* `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore`
  - *Verificación:* Proyecto configurado sin dependencias de CMS ni base de datos, conservando `tamplates.md` intacto.
- [x] **0.2 Configurar variables de entorno (`.env`)**
  - *Archivos:* `.env.example`, `.env.local`
  - *Verificación:* Variables para Sitio/i18n, WhatsApp Business (`573107269107`), Analítica GTM/GA4 y Correo (`origentravelcolombia@gmail.com` / Resend).
- [x] **0.3 Configurar Design System y activos oficiales del Manual de Marca**
  - *Archivos:* `src/app/globals.css`, `src/app/layout.tsx`, `src/app/icon.svg`, `public/brand/*.svg`, `public/images/*.jpg`
  - *Verificación:* Paleta 70/20/10 (`#F3EFE4`, `#1E2E15`, `#B0946B`), tipografías `Playfair Display` + `Plus Jakarta Sans`, favicon oficial y 4 fotografías editoriales locales listas.

---

## Fase 1: Capa de Contenido Estático (`src/content/`)
- [x] **1.1 Definir tipos e interfaces limpias**
  - *Archivos:* `src/content/types.ts`
  - *Verificación:* Tipos bilingües `ES` / `EN` para configuración, inicio, destinos, experiencias, sostenibilidad, nosotros, testimonios y aliados.
- [x] **1.2 Poblar módulos de contenido con datos oficiales**
  - *Archivos:* `src/content/site.ts`, `src/content/home.ts`, `src/content/destinations.ts`, `src/content/experiences.ts`, `src/content/pages.ts`, `src/content/index.ts`
  - *Verificación:* Datos oficiales cargados (`RNT 290417`, `NIT 1094894744-1`, `Armenia, Quindío`, `Tatiana Velásquez` y `Erika Mejia`, planes del Quindío para mujeres que viajan solas y grupos de bienestar).
- [ ] **1.3 Reemplazar textos/fotos finales cuando la dueña entregue material definitivo**
  - *Acción:* Actualizar archivos de `src/content/` y reemplazar imágenes en `public/images/` cuando cuenten con banco fotográfico propio, línea WhatsApp corporativa o testimonios reales.

---

## Fase 2: Internacionalización (`ES` / `EN`) y Layout Global
- [x] **2.1 Configurar enrutamiento multilingüe (`es` / `en`)**
  - *Archivos:* `src/app/page.tsx`, `src/app/[locale]/layout.tsx`, `src/lib/i18n/config.ts`, `src/lib/i18n/dictionaries.ts`
  - *Verificación:* Navegar a `/es` y `/en` cambia textos de UI, botones y etiquetas del navegador correctamente.
- [x] **2.2 Construir componentes de marca y utilidades**
  - *Archivos:* `src/components/ui/SeedDivider.tsx`, `src/components/ui/BrandLogo.tsx`, `src/components/ui/TopographicPattern.tsx`, `src/components/ui/InstagramIcon.tsx`, `src/lib/whatsapp.ts`
  - *Verificación:* Variantes de logotipo (Negativo vs Positivo) y generador de enlaces `wa.me` funcionan con textos codificados.
- [x] **2.3 Implementar Navbar (transparente → sticky) y Footer institucional**
  - *Archivos:* `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`, `src/components/layout/WhatsAppFloatingButton.tsx`
  - *Verificación:* En Hero superior el Navbar es transparente con logo Negativo; al hacer scroll pasa a fondo `#F3EFE4` con borde `#B0946B` y logo `#1E2E15`. Footer muestra las 4 columnas con datos oficiales (**Origen Travel Colombia**, **RNT 290417**, **NIT 1094894744-1**, **Armenia, Quindío**, Ley 679/2001 y Ley 1336/2009).

---

## Fase 3: Vista de Inicio (`Home`)
- [x] **3.1 Implementar secciones de la página de Inicio**
  - *Archivos:* `src/components/home/HeroSection.tsx`, `EssencePillars.tsx`, `FeaturedExperiences.tsx`, `PurposeSection.tsx`, `TrustBannerSection.tsx`, `TestimonialsSection.tsx`, `PartnersStrip.tsx`, `src/app/[locale]/page.tsx`
  - *Verificación:* Muestra Hero panorámico, 6 pilares de *Esencia Origen*, experiencias curadas del Quindío, propósito, bloque de viaje seguro y oculta Testimonios/Aliados mientras `TESTIMONIALS` y `PARTNERS` estén vacíos.

---

## Fase 4: Catálogo de Experiencias, Destinos y Detalle Interactivo
- [x] **4.1 Implementar catálogo filtrable de Experiencias (`/experiencias`)**
  - *Archivos:* `src/app/[locale]/experiencias/page.tsx`, `src/components/experiences/ExperienceCatalog.tsx`, `ExperienceCard.tsx`
  - *Verificación:* Filtros por tipo, duración y destino actualizan la grilla en cliente sin recargar la página.
- [x] **4.2 Implementar vista de Detalle de Experiencia (`/experiencias/[slug]`)**
  - *Archivos:* `src/app/[locale]/experiencias/[slug]/page.tsx`, `src/components/experiences/ItineraryAccordion.tsx`
  - *Verificación:* Muestra galería, resumen, acordeón día a día con viñeta de semilla, incluye/no incluye y reserva a WhatsApp con el nombre del plan precargado.
- [x] **4.3 Implementar vista de Destinos (`/destinos`)**
  - *Archivos:* `src/app/[locale]/destinos/page.tsx`
  - *Verificación:* Lista los destinos en `src/content/destinations.ts` con enlace filtrado hacia sus experiencias.

---

## Fase 5: Vistas Institucionales y Conversión
- [x] **5.1 Implementar vista de Sostenibilidad y Propósito (`/sostenibilidad`)**
  - *Archivos:* `src/app/[locale]/sostenibilidad/page.tsx`
  - *Verificación:* Renderiza compromisos regenerativos y mitigación de huella de carbono.
- [x] **5.2 Implementar vista Nosotros (`/nosotros`)**
  - *Archivos:* `src/app/[locale]/nosotros/page.tsx`
  - *Verificación:* Presenta historia en Armenia, Quindío, manifiesto y fichas del equipo (**Tatiana Velásquez** y **Erika Mejia**).
- [x] **5.3 Implementar vista Contacto y endpoint de correo (`/contacto`)**
  - *Archivos:* `src/app/[locale]/contacto/page.tsx`, `src/components/contact/ContactForm.tsx`, `src/app/api/contact/route.ts`
  - *Verificación:* Validación de campos, envío vía Resend hacia `origentravelcolombia@gmail.com` cuando `RESEND_API_KEY` esté configurada, y confirmación con continuidad directa en WhatsApp.

---

## Fase 6: SEO, Analítica y Despliegue
- [x] **6.1 Configurar SEO técnico, metadatos y analítica**
  - *Archivos:* `src/app/sitemap.ts`, `src/app/robots.ts`, `src/components/analytics/AnalyticsScripts.tsx`, `generateMetadata()` en todas las rutas `[locale]`
  - *Verificación:* `/sitemap.xml` y `/robots.txt` compilados; GTM / GA4 se activan automáticamente al definir `NEXT_PUBLIC_GTM_ID` o `NEXT_PUBLIC_GA4_ID`.
- [ ] **6.2 Auditoría móvil, Lighthouse y puesta en producción**
  - *Acción:* Desplegar en Vercel (o hosting elegido), conectar dominio oficial y validar en móvil real.
  - *Verificación:* `npm run lint`, `npm run typecheck` y `npm run build` sin errores; Lighthouse Performance ≥ 90 y SEO ≥ 95.
