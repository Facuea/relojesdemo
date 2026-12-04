# ORO — Fine Timepieces

Landing page de una marca de relojes ficticia. React, Vite, Tailwind CSS y Lucide.

## Desarrollo

    npm install
    npm run dev
    npm test

## Despliegue en Cloudflare

En el panel de Cloudflare: Workers & Pages, Create, importar este repositorio.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (usa `wrangler.jsonc`)

Si se usa Pages en lugar de Workers: build command `npm run build`, directorio de salida `dist`.

## Nota

Marca, modelos, precios, testimonios y distribuidores son inventados. Los formularios no envían datos.
Las fotografías son de Unsplash y Wikimedia Commons (ver `public/img/CREDITOS.txt`).
