# LE H — Showcase

Site vitrine de LE H, MC, host et showman basé à Paris (FR / EN / ES).

Stack : React 19, TanStack Start (SSR), Tailwind CSS 4, Three.js, déployé sur Vercel via Nitro.

## Développement

Node.js 22 ou plus.

```sh
npm install
npm run dev        # http://localhost:8080
```

## Production

```sh
npm run build      # génère .output/
npm start          # sert le build en local (Node)
```

### Déployer sur Vercel

1. Importer le dépôt GitHub dans Vercel (framework détecté automatiquement : aucun réglage à faire).
2. Une fois le nom de domaine branché, ajouter la variable d'environnement `SITE_URL`
   (ex. `https://www.leh-mc.com`) puis redéployer.
   Sans elle, le site utilise automatiquement l'URL de production Vercel pour le SEO
   (liens canoniques, sitemap, robots.txt, aperçus de partage).

## Contenu

- Textes et traductions : `src/lib/i18n.tsx`
- Titres / descriptions SEO : `src/lib/seo.ts`
- Photos et vidéos : `src/assets/`
- Dossier presse téléchargeable : `public/documents/`
