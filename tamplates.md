# Arquitectura Web, Estrategia UX/UI y Sistema Autogestionable
**Marca:** ORIGEN TRAVEL COLOMBIA  
**Base Visual:** Manual de Marca Actualizado & Nuevo Isotipo (Semilla con Espiral de Origen)  

---

## 1. Benchmark: Cómo estructuran sus webs las agencias de viajes con mayor revenue del mundo

Las agencias y operadores turísticos líderes en ingresos a nivel global —como **Intrepid Travel**, **G Adventures**, **Abercrombie & Kent**, **Audley Travel**, **Backroads** y **Jacada Travel**— se alejan de las plantillas saturadas tipo buscador masivo (como Expedia o Booking) y apuestan por **arquitecturas editoriales de alta conversión**, diseñadas para vender experiencias curadas y de alto valor percibido.

### 1.1. Patrones estructurales clave

* **Navbar (Barra de navegación superior):**
  * **Comportamiento:** Transparente sobre la imagen principal (*Hero*) con logotipo en versión negativa, transformándose en barra fija (*sticky*) con fondo sólido al hacer scroll hacia abajo.
  * **Estructura limpia:** Máximo 5 a 6 enlaces principales (*Inicio, Experiencias, Destinos, Nosotros, Sostenibilidad, Blog*), selector de idioma (`ES / EN`) y **un único botón de acción principal (CTA)** destacado (*"Contáctanos"* o *"Diseña tu viaje"*).
  * **En móvil:** Menú desplegable de pantalla completa con acceso directo a WhatsApp y teléfono.

* **Hero Section (Primera pantalla):**
  * Fotografía panorámica a sangre (*full-bleed*) o video ambiental silencioso de alta resolución.
  * Titular emocional corto (máximo 8 palabras) acompañado de un subtítulo de propósito.
  * Buscador minimalista de experiencias (Filtro por *Destino*, *Mes* o *Tipo de transformación*) o botón CTA directo hacia el catálogo.

* **Cuerpo de página (Narrativa de confianza y conversión):**
  1. **Propuesta de valor y propósito:** Pilares de sostenibilidad, impacto en comunidades locales y bienestar (clave en *Intrepid* y *G Adventures*).
  2. **Experiencias destacadas (Cards curadas):** Tarjetas amplias con fotografía protagonista, duración, nivel de inmersión y precio base, evitando sobrecarga de etiquetas promocionales.
  3. **Prueba social y credenciales:** Testimonios reales de viajeros, alianzas locales y certificaciones turísticas.
  4. **Itinerario interactivo (Página de detalle de plan):** Acordeón día a día, mapa del recorrido, qué incluye / no incluye y formulario rápido de reserva o cotización por WhatsApp.

* **Footer (Pie de página institucional):**
  * Fondo oscuro sólido de alto contraste dividido en 4 columnas:
    1. Logotipo en negativo + manifiesto breve de marca.
    2. Navegación rápida y destinos principales.
    3. Información legal obligatoria en Colombia (**RNT — Registro Nacional de Turismo**, NIT, políticas de sostenibilidad, prevención de explotación infantil — Ley 679 de 2001 y Ley 1336 de 2009).
    4. Datos de contacto directo en Armenia, Quindío, redes sociales (`@OrigenTravelCol`) y suscripción a boletín.

---

## 2. Estilo Visual Adaptado a ORIGEN TRAVEL COLOMBIA

Tomando como guía estricta la paleta oficial del Manual de Marca y el nuevo logotipo con la **semilla con espiral de origen**, el estilo óptimo es **«Editorial Orgánico & Bienestar Consciente»**.

### 2.1. Aplicación de la Paleta de Marca en Interfaz (Regla 70 / 20 / 10)

| Proporción | Color Oficial | Código HEX | Aplicación en la Web |
| :--- | :--- | :--- | :--- |
| **70% (Lienzo)** | **Blanco Roto** | `#F3EFE4` | Fondo general del sitio en reemplazo del blanco puro, aportando calidez editorial tipo papel natural. |
| **20% (Estructura)** | **Verde Bosque** | `#1E2E15` | Tipografías principales, títulos, fondo del *Hero* con degradado lateral, botones secundarios y *Footer*. |
| **10% (Acento)** | **Arena** | `#B0946B` | Botones CTA principales (*"Descubre tu origen"*), líneas divisorias sutiles, ícono de avión y estados *hover*. |

### 2.2. Integración del Nuevo Logotipo e Isotipo (Semilla Espiral)

* **En el Navbar:**
  * *Estado inicial (sobre Hero oscuro):* Logotipo en versión **Negativo** (`Blanco Roto #F3EFE4` con avión en `Arena #B0946B`).
  * *Estado sticky (al bajar por la página):* Fondo `Blanco Roto #F3EFE4` con borde inferior en `Arena` y logotipo en **Versión Principal** (`Verde Bosque #1E2E15`).
* **En el Favicon y pestaña del navegador:**
  * Uso exclusivo del **Isotipo independiente** (semilla con espiral) en `Verde Bosque` sobre fondo `Blanco Roto`.
* **Elementos gráficos de apoyo:**
  * Utilizar la semilla en formato pequeño (`20px`) como divisor editorial entre secciones y como viñeta de los días en cada itinerario.

### 2.3. Sistema Tipográfico Web

* **Titulares emocionales:** Tipografía **Serif editorial con itálicas expresivas** (ej. *Playfair Display* o *Lora*), combinando redonda e itálica para enfatizar palabras clave (*«Viajes que dejan huella, experiencias que transforman»*).
* **Navegación, textos y fichas de planes:** **Calibri** o **Plus Jakarta Sans / Inter** para garantizar lectura nítida en celulares, tablas de precios e itinerarios.

---

## 3. Arquitectura Autogestionable: Cómo la dueña puede editar banners, imágenes y planes en minutos

Para que la dueña de **ORIGEN TRAVEL COLOMBIA** pueda cambiar fotos, actualizar banners principales, crear nuevos planes turísticos o modificar precios de forma rápida, intuitiva y desde el celular o computador sin tocar código, se recomiendan **dos opciones probadas**:

### Opción A: WordPress + Elementor Pro + Custom Post Types (Recomendada para control total y SEO)
Es el estándar más amigable para propietarios de agencias de viajes que desean autogestionar su contenido visual y escalar en Google.

* **¿Cómo lo edita la dueña?**
  1. **Cambio de Banners y Textos de Inicio:** Entra a su panel (`/wp-admin`), abre la página de Inicio con **Elementor**, hace clic directamente sobre la foto del banner o el titular, sube la nueva imagen desde su galería y presiona **"Actualizar"**. Tiempo estimado: **2 minutos**.
  2. **Gestión de Planes y Experiencias (Módulo «Mis Viajes»):** Se crea una sección exclusiva en el menú llamada **Planes / Experiencias** con campos estructurados sencillos (como llenar un formulario):
     * Nombre del plan y destino (ej. *Inmersión Cafetera y Bienestar en el Quindío*).
     * Galería de fotos y foto de portada.
     * Duración (ej. *4 días / 3 noches*) y precio desde.
     * Resumen e itinerario día por día.
     * Botón automático de reserva directa a WhatsApp con el nombre del plan precargado.
  3. **Bloqueo de estilos de marca:** Los colores (`#1E2E15`, `#B0946B`, `#F3EFE4`) y las tipografías quedan preconfigurados globalmente para que, sin importar cuántas fotos o planes suba la dueña, la web nunca pierda la estética del Manual de Marca.

### Opción B: Webflow con Webflow CMS (Recomendada si se prioriza diseño editorial ultralimpio)
* **¿Cómo lo edita la dueña?**
  * Accede al **Modo Editor** directamente sobre la página real (sin paneles técnicos).
  * Hace clic encima de cualquier banner o fotografía para reemplazarla arrastrando el archivo desde su computador.
  * Abre la pestaña **Colecciones > Planes de Viaje** para duplicar un plan existente, cambiar fechas, tarifas o fotos y publicarlo con un clic.

---

## 4. Estructura de Contenidos Recomendada (Mapa del Sitio)

1. **Inicio (Home):**
   * *Hero inmersivo:* Banner editable + titular + botón *"Descubre tu origen"*.
   * *Esencia Origen:* Los 6 pilares de transformación personal y sostenibilidad del Manual de Marca.
   * *Experiencias Curadas:* Carrusel editable de los 3 a 6 planes principales.
   * *Nuestro Propósito:* Historia de la marca en Armenia, Quindío, y compromiso ambiental.
   * *Testimonios y Footer institucional.*
2. **Experiencias / Planes (Catálogo filtrable):**
   * Filtro rápido por duración, tipo de experiencia (*Bienestar, Naturaleza, Cultura Local, Sostenibilidad*) y destino.
3. **Detalle de Cada Plan (Plantilla dinámica):**
   * Galería HD, resumen ejecutivo, itinerario día a día, qué incluye, recomendaciones y reserva directa vía formulario o WhatsApp.
4. **Sostenibilidad y Propósito:**
   * Acciones concretas de conservación y turismo regenerativo en Colombia.
5. **Nosotros:**
   * Equipo directivo (Tatiana Velásquez López y Daniel A. Duque Orozco) y filosofía de marca.
6. **Contacto:**
   * Formulario de diseño de viaje a la medida, WhatsApp directo y datos de oficina en Armenia, Quindío.

---

## 5. Checklist de Entrega Técnica para el Desarrollo

* **Optimización automática de imágenes (WebP):** Configurar compresión automática al subir fotos para que los banners en alta definición carguen en menos de 1.5 segundos en redes móviles.
* **Integración directa con WhatsApp Business:** Botón flotante y botones dentro de cada plan con mensaje personalizado automático (ej. *"Hola Origen Travel, me interesa recibir información sobre el plan..."*).
* **Analítica y SEO local:** Configuración de metadatos para búsquedas de turismo consciente, bienestar y naturaleza en Colombia y el Eje Cafetero.