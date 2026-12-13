# CV Tech Builder

**Español** · [English](README.en.md)

Creador de currículum para trabajos en tecnología. Está hecho solo con HTML, CSS y JavaScript, sin librerías ni servidor, y se puede instalar como app (PWA).

Los datos se guardan en tu navegador. La app no los envía a ningún sitio.

## Funciones

### Contenido del CV
- Datos personales: nombre, puesto objetivo, email, teléfono, ubicación, GitHub, LinkedIn y portafolio.
- Secciones: perfil, habilidades técnicas por categoría, experiencia, proyectos (con enlace y stack), educación, certificaciones e idiomas.
- Secciones propias: charlas, voluntariado, open source o la que quieras.
- Añadir, quitar y reordenar entradas, arrastrando (ratón o dedo) o con flechas.
- Consejos junto a cada logro de experiencia y proyectos: verbo de acción y cifras.
- Vista previa en vivo con estimación del número de páginas.

### Diseño
- 4 plantillas: clásica ATS (una columna), moderna, terminal y dos columnas.
- Color de acento, tipografía, tamaño de letra, interlineado, espacio entre secciones y márgenes.
- Papel A4 o Carta (US Letter).
- Orden y visibilidad de las secciones.
- Botón para restablecer el diseño.

### Revisión ATS
- Puntuación orientativa con 11 comprobaciones: email y teléfono, puesto objetivo, enlaces, extensión del perfil, número de habilidades, experiencias o proyectos, verbos de acción, logros con cifras, número de páginas y diseño de una columna.
- Comparación con una oferta: pega el texto y verás qué tecnologías están en tu CV y cuáles faltan.

### Versiones
- Varias versiones del CV, por ejemplo una por oferta.
- Duplicar, renombrar y eliminar.
- Cada versión guarda su contenido, diseño, idioma y oferta.

### Exportar y copias de seguridad
- **Descargar PDF**, mediante el diálogo de impresión del navegador.
- **Exportar como texto**, para pegar en formularios: copiar o descargar `.txt`.
- **Guardar / Importar JSON** de la versión abierta.
- **Guardar copia de todo / Restaurar copia** con todas las versiones.

### Comodidad
- Interfaz y títulos del CV en español o inglés. El texto que escribes no se traduce.
- Guardado automático.
- Deshacer y rehacer: Ctrl+Z y Ctrl+Y (Cmd en Mac).
- Sincronización entre pestañas.
- Vista para móvil con botón Editar / Vista previa.
- Instalable y con uso sin conexión, cuando se sirve por `http` o `https`.

## Cómo usarla
1. Edita los datos de ejemplo, que son ficticios, o usa **Archivo → Vaciar**.
2. Ajusta el diseño en la pestaña **Diseño**.
3. Revisa la pestaña **Revisión ATS**.
4. Pulsa **Descargar PDF** y elige "Guardar como PDF". Desactiva "Encabezados y pies de página" si aparecen.

## Probar en local
```bash
python3 -m http.server
```
Abre <http://localhost:8000>.

## Archivos
| Archivo | Contenido |
|---|---|
| `index.html` | La aplicación completa |
| `manifest.webmanifest` | Datos para instalarla |
| `sw.js` | Uso sin conexión |
| `icon-*.png`, `apple-touch-icon.png` | Iconos |

## Privacidad y limitaciones
- Si borras los datos del navegador, pierdes tus CV. Haz copias de seguridad.
- No subas tus copias `.json` a un repositorio público: contienen tus datos personales.
- La puntuación ATS es una guía propia, no la nota de ningún sistema real.
- La detección de verbos y tecnologías usa listas y puede equivocarse.
- Para enviar a portales de empleo, es más segura una plantilla de una columna.
