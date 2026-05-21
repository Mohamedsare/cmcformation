# CMC Formation Koudougou

Site vitrine et tableau de bord pour le centre de formation **CMC Formation** (Koudougou, Burkina Faso).

- **Stack** : Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui
- **Site public** : formations, inscription, contact, FAQ, galerie
- **Dashboard** : inscriptions, apprenants, certificats, paiements, messages, rôles, site public (stats)

## Développement local

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

Connexion dashboard : [http://localhost:3000/dashboard/connexion](http://localhost:3000/dashboard/connexion)  
Compte admin démo : `admin@cmcformation.bf` / `admin2026`

## Déploiement Vercel

Guide détaillé : **[DEPLOY-VERCEL.md](./DEPLOY-VERCEL.md)**

Résumé : importer le repo sur Vercel, définir `NEXT_PUBLIC_SITE_URL` en production, déployer. Les images doivent être dans `public/images/`.

## Documentation client

- [GUIDE-FONCTIONNALITES.md](./GUIDE-FONCTIONNALITES.md) — présentation des fonctionnalités (client)

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build production (identique à Vercel) |
| `npm run start` | Serveur après build |
| `npm run lint` | ESLint |
