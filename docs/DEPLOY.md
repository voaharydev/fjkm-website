# Déploiement Vercel (repo `website`)

Ce monorepo est déployé via le projet Vercel existant lié à [Fjkm-Quebec/website](https://github.com/Fjkm-Quebec/website).

## Configuration Vercel (dashboard)

**Settings → General**

- **Root Directory** : `apps/web`
- **Include source files outside of the Root Directory in the Build Step** : activé

**Settings → Environment Variables** (Production + Preview)

| Variable                     | Description                               |
| ---------------------------- | ----------------------------------------- |
| `GOOGLE_SHEET_ID`            | ID du Google Sheet calendrier             |
| `GOOGLE_SHEET_GID`           | Onglet événements ponctuels (souvent `0`) |
| `GOOGLE_SHEET_RECURRING_GID` | Onglet événements récurrents              |

## Fichiers de config

- [`vercel.json`](../vercel.json) — install/build si le projet pointe à la racine du repo
- [`apps/web/vercel.json`](../apps/web/vercel.json) — install/build si Root Directory = `apps/web`

## Pousser en production

```bash
git push website feature/alimanaka:main --force
```

(Voir le remote `website` : `git@github.com:Fjkm-Quebec/website.git`)

## Développement

Le dépôt de travail reste `Fjkm-Quebec/monorepo` ; seul `website` déclenche le déploiement Vercel.
