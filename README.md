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
- Las ruedas se dibujan en `src/ruedas/` con funciones puras de geometría.
- Las cabeceras de seguridad están en `public/_headers`.

## Publicación

Cloudflare Workers sirve `dist` en la raíz del dominio (`wrangler.jsonc`). Con el repositorio conectado, cada subida a `main` se publica sola:

- Build command: `pnpm test && pnpm build`
- Deploy command: `npx wrangler deploy`
