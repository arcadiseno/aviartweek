# AVIART WEEK 2027

Sitio oficial de AVIART WEEK 2027. Es estático, se edita con TinaCMS y se publica en Vercel.

## Editar el contenido
Entra a **https://TU-SITIO.vercel.app/admin** e inicia sesión con tu cuenta de Tina Cloud. Al guardar, Tina hace commit en este repositorio y Vercel vuelve a publicar el sitio en uno o dos minutos.

Todo el contenido vive en `content/site.json`: textos ES/EN, fechas, fotos, logos, agenda, patrocinadores y Relive. Las fotos y videos que se suben quedan en `public/media/`.

## Estructura
- `public/index.html`: diseño y animaciones.
- `content/site.json`: contenido. Lo edita Tina.
- `content/fonts.json` (opcional): rutas de la tipografía Artegra.
- `tina/config.ts`: campos del editor.
- `tools/build.mjs`: genera `public/content.js` y, si Tina Cloud está configurado, compila `/admin`.

## Vercel
`vercel.json` ya define el build (`npm run build`) y la carpeta de salida (`public`). Variables de entorno necesarias para el editor:
- `TINA_CLIENT_ID`
- `TINA_TOKEN` (token de solo lectura)

Sin esas variables, el sitio se publica igual, pero sin `/admin`.
