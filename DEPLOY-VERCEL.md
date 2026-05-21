# Déploiement sur Vercel — CMC Formation

## Prérequis

- Compte [Vercel](https://vercel.com) (gratuit possible)
- Dépôt Git (GitHub, GitLab ou Bitbucket) avec le code du projet
- **Images** : vérifier que `public/images/` est bien versionné (`git add public/images`)

## Étapes

1. **Pousser le code** sur GitHub (ou autre) :
   ```bash
   git add .
   git commit -m "Préparation déploiement Vercel"
   git push origin main
   ```

2. Sur [vercel.com/new](https://vercel.com/new) → **Import** du dépôt `cmcf`.

3. Vercel détecte automatiquement **Next.js** (voir `vercel.json` : build `npm run build`, Node 20).

4. **Variables d'environnement** (Settings → Environment Variables) :

   | Nom | Valeur | Environnement |
   |-----|--------|---------------|
   | `NEXT_PUBLIC_SITE_URL` | `https://votre-domaine.bf` | Production |

   Copier depuis `.env.example`. Sans cette variable, Vercel utilise l’URL `*.vercel.app` (sitemap et partages sociaux).

5. Cliquer **Deploy**. Le build doit passer (`npm run build` en local = même commande).

6. **Domaine personnalisé** (optionnel) : Vercel → Project → Domains → ajouter `cmcformation.bf` (ou sous-domaine) et suivre les instructions DNS chez votre hébergeur.

## Après mise en ligne

- Site public : `https://votre-url/`
- Tableau de bord : `https://votre-url/dashboard/connexion`
- Compte admin démo : `admin@cmcformation.bf` / `admin2026` (à changer avant mise en production réelle)

## Notes importantes

- **Données dashboard** (inscriptions, analytics, catalogue admin) : stockées dans le **navigateur** (`localStorage`) — chaque poste a ses propres données tant qu’il n’y a pas d’API backend.
- **Prévisualisations Vercel** : chaque branche/PR obtient une URL `*.vercel.app` ; définir `NEXT_PUBLIC_SITE_URL` seulement en **Production** si vous utilisez un domaine fixe.
- Région de déploiement : **Paris (cdg1)** dans `vercel.json` (proche de l’Europe / Afrique de l’Ouest).

## Vérification locale avant deploy

```bash
npm ci
npm run build
npm run start
```

Puis ouvrir `http://localhost:3000`.
