# AK Agency — site vitrine

Site de l'agence, en Next.js. Il n'a ni base de données ni espace d'administration : tout le contenu est dans le code.

## Lancer le site

```bash
npm install
npm run dev    # http://localhost:3000
npm run build && npm start   # version de production
```

## Variables d'environnement (`.env.local`)

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Adresse publique du site (sitemap, liens de partage) |
| `CONTACT_EMAIL` | Adresse qui reçoit les demandes du formulaire de contact |
| `RESEND_API_KEY` | Clé [Resend](https://resend.com) pour envoyer ces demandes par email |

## Où modifier le contenu

- `lib/company.ts` : nom, ville, téléphone, mentions légales
- `lib/offers.ts` : les trois offres
- `lib/projects.ts` : les réalisations (la section apparaît dès qu'un projet est ajouté)
- `app/page.tsx` : la page d'accueil
