# Portafolio profesional · David Alejandro Sánchez Vital

Portafolio web individual: carta de presentación técnica con mis proyectos, habilidades, trayectoria y un formulario de contacto. Está hecho para publicarse junto con los portafolios de mis compañeros, por eso todo usa el prefijo **`das`** y no choca con otros estilos ni scripts.

- **Sitio publicado:** https://alejandrosanch3z010-ui.github.io/portafolio/
- **Institución:** Instituto Tecnológico Superior de Irapuato (ITESI), Ingeniería en Informática, 7.º semestre
- **Materia:** Desarrollo de Aplicaciones Web · Docente: Francisco Hunahpu Sahagún González

## Capturas

| Escritorio | Celular |
|---|---|
| ![Hero en escritorio con el ecosistema 3D](docs/capturas/escritorio.webp) | ![Hero en celular con el ecosistema 3D](docs/capturas/movil.webp) |

![Vista detallada de Mala Fama Games con métricas y arquitectura](docs/capturas/detalle-proyecto.webp)

## Secciones

1. **Hero:** carrera, nombre, especialización, propuesta de valor, botones (CV en PDF, GitHub y contacto) y un ecosistema 3D interactivo (Canvas y JavaScript puro, con proyección en perspectiva propia y sin librerías) con mis cuatro áreas: desarrollo web, apps móviles, bases de datos, y equipo y despliegue. Reacciona al cursor, acerca la estación al pasar encima, muestra un panel con el detalle al seleccionarla, funciona con toque y respeta `prefers-reduced-motion`.
2. **Proyectos:** 7 proyectos con filtros por tipo, captura en marco de navegador, problema, mi parte, tecnologías y enlaces. Mala Fama Games y PeopleLink tienen vista detallada con arquitectura, retos y resultados.
3. **Habilidades:** azulejos agrupados por área (lenguajes, web y móvil, bases de datos, herramientas e idiomas), sin barras de porcentaje; lo que sigo aprendiendo lleva borde punteado.
4. **Trayectoria:** perfil profesional con datos clave, línea de tiempo con formación, servicio social, actividades y trabajo, más una nota honesta sobre certificaciones.
5. **Mi universo musical:** mi playlist principal con el reproductor oficial de Spotify (embed), mis estadísticas y géneros del Wrapped 2026, mi top 5 de artistas, mis álbumes más escuchados en abanico, mi historia musical por año y una playlist para cada momento (cantar, manejar de noche, Minecraft, estudiar…). Sin API ni tokens: solo enlaces y el reproductor público de Spotify.
6. **Contacto:** formulario validado con JavaScript que abre el cliente de correo (mailto).

## Tecnologías

- HTML5 semántico (`header`, `main`, `section`, `article`, `footer`, `dialog`)
- CSS3 mobile-first: variables en el contenedor, Grid, Flexbox, `@container`, `:has()`, `mask-image`
- JavaScript puro en una función autoejecutable: `IntersectionObserver`, `requestAnimationFrame`, `<dialog>` y validación del formulario
- Google Fonts: Chakra Petch y Poppins
- Íconos: Devicon (MIT) y un sprite propio en `assets/icons/iconos.svg`
- Sin frameworks ni librerías de CSS o JS

## Compatibilidad con los portafolios del equipo

- Todo el HTML visible está dentro de `<div class="das">` y todo el CSS empieza con `.das` (o con las clases globales `das-js`, `das-reveal` y `das-modal-open`).
- Las variables CSS se definen en `.das`, no en `:root`.
- Fuera del contenedor solo hay `html { scroll-behavior; scroll-padding-top }` y `body { margin; background }`.
- El JavaScript no crea variables globales y solo busca elementos dentro de `.das`.
- Todas las rutas son relativas, así que funciona dentro de una subcarpeta de GitHub Pages.

## Estructura

```
portafolio/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── img/      capturas (.webp, menos de 60 KB), favicon.svg y arquitectura-malafama.svg
│   └── icons/    íconos de Devicon (.svg) e iconos.svg (íconos propios)
└── docs/
    ├── cv-david-sanchez-vital.pdf
    └── capturas/  imágenes de este README
```

## Ejecutar en local

Los íconos propios se cargan con `<use>` desde un archivo SVG, por eso conviene abrir el sitio con un servidor local y no con doble clic:

```bash
# Opción 1: Python
python -m http.server 8000
# y abrir http://localhost:8000

# Opción 2: XAMPP
# copiar la carpeta en C:\xampp\htdocs\portafolio y abrir http://localhost/portafolio
```

También funciona con la extensión **Live Server** de VS Code.

## Publicar en GitHub Pages

1. Subir los cambios a la rama `main` del repositorio `portafolio`.
2. En GitHub: **Settings → Pages**.
3. En **Source** elegir **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guardar.
4. Esperar uno o dos minutos y abrir https://alejandrosanch3z010-ui.github.io/portafolio/

## Accesibilidad y rendimiento

- Enlace «Saltar al contenido», foco visible y navegación completa con teclado.
- Menú móvil con `aria-expanded`; filtros con `aria-pressed` y conteo en `aria-live`.
- Formulario con etiquetas, `aria-invalid` y mensajes con `role="alert"`.
- Respeta `prefers-reduced-motion`: sin animaciones de entrada, giros, puntos viajeros ni inclinación.
- Imágenes en WebP de menos de 60 KB con `width`, `height`, `alt` y `loading="lazy"`.
- Sin desbordamiento horizontal en 390, 820 y 1440 px.

## Créditos

- Íconos de tecnologías: [Devicon](https://devicon.dev), licencia MIT.
- Tipografías: Chakra Petch y Poppins, de Google Fonts (licencia SIL Open Font).
