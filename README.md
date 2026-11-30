# AVIART WEEK 2027 — sitio público

Versión pública del sitio, sin editor. Se publica en Vercel automáticamente con cada cambio en `main`.

## Cómo se actualiza
1. El contenido se edita en el editor de AVIART (el enlace privado en Claude, botón "Editar sitio").
2. Al pedir "publica en Vercel", se exporta lo guardado en el editor (textos, fotos, logos, videos, tipografías) y se sube a este repositorio.
3. Vercel detecta el cambio y actualiza el sitio.

## Archivos
- `index.html`: diseño y animaciones.
- `content.js`: contenido base.
- `published.js`: contenido publicado desde el editor. Se genera automáticamente, no se edita a mano.
- `assets/`, `media/`: logotipo y archivos subidos.

Sitio estático: no requiere build. En Vercel: Framework Preset "Other", sin build command.
