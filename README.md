# AK Agency — site vitrine

Site de l'agence, en Next.js. Il n'a ni base de données ni espace d'administration : tout le contenu est dans le code.

## Lancer le site

```bash
npm install
npm run dev    # http://localhost:3000
npm run build && npm start   # version de production
```

`npm run build` utilise webpack (`next build --webpack`), pas Turbopack. Pour traiter le CSS, Turbopack lance un processus d'aide et s'y connecte par un port local. Depuis fin septembre 2026, les serveurs de build Hostinger bloquent ces ports, et le build échoue sur `app/globals.css` avec « node process exited before we could connect to it ». Webpack n'utilise pas de port local. À partir de Next.js 16.3.3, Turbopack ne build plus du tout sur Hostinger : il demande une version de glibc plus récente que celle de leurs serveurs. Garde donc `--webpack` tant que le site est hébergé là-bas. En développement, `npm run dev` reste sur Turbopack.

## Variables d'environnement (`.env.local`)

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Adresse publique du site (sitemap, liens de partage) |
| `CONTACT_EMAIL` | Adresse qui reçoit les demandes du formulaire de contact |
| `RESEND_API_KEY` | Clé [Resend](https://resend.com) pour envoyer ces demandes par email |

## Où modifier le contenu

- `lib/company.ts` : nom, ville, téléphone, mentions légales
- `lib/offers.ts` : les trois offres
- `app/page.tsx` : la page d'accueil
