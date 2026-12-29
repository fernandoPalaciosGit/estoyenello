# Estoy en ello

Portada de https://estoyenello.app: una tarjeta por aplicación. React, TypeScript y Vite; sin servidor, cookies ni analítica.

## Desarrollo

Requiere Node 24 y pnpm 10.

```sh
pnpm install
pnpm dev
pnpm test && pnpm lint && pnpm build
```

- Las direcciones de las aplicaciones están en `src/apps.ts`. Con `null`, la tarjeta dice «Muy pronto».
- La tarjeta de parada (`src/Parada.tsx`) enseña sus dos modalidades, `src/Flor.tsx` y `src/Ojo.tsx`, con los colores de la app.
- El mapa de Mallorca se dibuja en `src/mallorca/` con los términos municipales de pobles (obra derivada de icgib.org, CC BY).
- La maqueta de Palma (`src/palma/`) es un dibujo inventado: no usa los límites oficiales de los barrios.
- Las ruedas se dibujan en `src/ruedas/` con funciones puras de geometría.
- Las ruedas se animan una vez al verse y al pasar el ratón (`src/useAnimarAlVer.ts`); solo el ojo late y la flor se mece siempre. Con movimiento reducido no se mueve nada.
- Las cabeceras de seguridad están en `public/_headers`.

## Buscadores y asistentes de IA

`src/prerender.tsx` escribe la portada y las dos guías (`src/guias/`) en el HTML, porque muchos robots no ejecutan JavaScript. Título, descripción y datos estructurados están en cada `.html` de la raíz; los permisos, en `public/robots.txt`; las páginas, en `public/sitemap.xml`; el resumen para asistentes, en `public/llms.txt`.

## Publicación

Cloudflare Workers sirve `dist` en la raíz del dominio (`wrangler.jsonc`). Con el repositorio conectado, cada subida a `main` se publica sola:

- Build command: `pnpm test && pnpm build`
- Deploy command: `npx wrangler deploy`
