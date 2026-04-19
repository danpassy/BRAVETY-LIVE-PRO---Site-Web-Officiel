# BRAVETY LIVE PRO - Site Web Officiel

Site vitrine de **BRAVETY LIVE PRO**, entreprise specialisee en ingenierie audio, prestations evenementielles, maintenance et conception de systemes audio professionnels au Gabon.

Le projet est construit avec **Next.js 16 (App Router)**, **React 19**, **TypeScript** et **Tailwind CSS v4**.

## Objectifs Du Projet

- Presenter les services, references et realisations de BRAVETY LIVE PRO.
- Centraliser les demandes clients via un formulaire de devis.
- Recevoir les demandes de contact en email reel sur `danbouss22@gmail.com`.
- Offrir un site rapide, responsive et simple a maintenir.

## Fonctionnalites Principales

- Pages marketing: accueil, services, realisations, galerie, a propos, contact.
- Donnees de marque et contenus centralises dans `lib/site-data.ts`.
- Formulaire de devis connecte a une API server-side (`/api/devis`).
- Envoi SMTP reel via `nodemailer` avec validation minimale des champs.
- UI responsive desktop/mobile avec composants reutilisables.

## Stack Technique

- **Framework**: Next.js `16.2.4` (App Router)
- **UI**: React `19.2.4`
- **Langage**: TypeScript
- **Styles**: Tailwind CSS v4
- **Email**: Nodemailer (SMTP Gmail)
- **Lint**: ESLint 9 + `eslint-config-next`

## Prerequis

- Node.js 20+
- npm 10+ (ou version compatible lockfile npm)

## Installation Et Lancement

1. Installer les dependances:

```bash
npm install
```

2. Creer votre fichier d'environnement local:

```bash
cp .env.example .env.local
```

3. Completer les variables SMTP dans `.env.local`.

4. Lancer le serveur de developpement:

```bash
npm run dev
```

5. Ouvrir: `http://localhost:3000`

## Variables D'Environnement

Le formulaire `/contact` depend de la configuration SMTP.

| Variable | Description | Exemple |
| --- | --- | --- |
| `SMTP_HOST` | Serveur SMTP | `smtp.gmail.com` |
| `SMTP_PORT` | Port SMTP | `587` |
| `SMTP_USER` | Email expediteur (auth SMTP) | `danbouss22@gmail.com` |
| `SMTP_PASS` | Mot de passe d'application Gmail | `xxxxxxxxxxxxxxxx` |
| `SMTP_FROM` | Expediteur affiche dans l'email | `BRAVETY LIVE PRO <danbouss22@gmail.com>` |

Important:
- Pour Gmail, activer la double authentification puis generer un **mot de passe d'application**.
- Le destinataire est actuellement fixe dans `app/api/devis/route.ts` sur `danbouss22@gmail.com`.

## Scripts Disponibles

```bash
npm run dev    # serveur local
npm run lint   # analyse ESLint
npm run build  # build de production
npm run start  # demarre l'app en mode production
```

## Structure Du Projet

```text
app/
  api/devis/route.ts       # endpoint POST pour envoi email
  contact/page.tsx         # page contact
  services/page.tsx
  realisations/page.tsx
  galerie/page.tsx
  a-propos/page.tsx
  layout.tsx               # layout global + metadata
  page.tsx                 # accueil
components/
  devis-form.tsx           # formulaire client
  site-header.tsx
  site-footer.tsx
  ui/                      # primitives UI (button, card...)
lib/
  site-data.ts             # contenu marque, services, references
public/
  assets/                  # images/videos du site
```

## Flux Formulaire Contact

1. L'utilisateur soumet le formulaire (`components/devis-form.tsx`).
2. La page appelle `POST /api/devis`.
3. Le route handler valide les champs.
4. Le serveur envoie un email via SMTP (`nodemailer`).
5. La boite `danbouss22@gmail.com` recoit la demande.

## Deploiement

Le projet peut etre deploye sur Vercel ou tout hebergeur Node.js compatible Next.js 16.

Checklist deploiement:
- Definir les variables `SMTP_*` en environnement de production.
- Verifier `npm run build`.
- Tester une soumission reelle depuis `/contact` apres mise en ligne.

## Docker

Le projet est configure pour Docker avec `output: "standalone"` (build Next optimise pour conteneur).

Fichiers ajoutes:
- `Dockerfile` (multi-stage, image de production)
- `.dockerignore`
- `docker-compose.yml`

### Build et run avec Docker

Prerequis: Docker Desktop doit etre demarre (daemon actif).

1. Construire l'image:

```bash
docker build -t bravety-live-pro .
```

2. Lancer le conteneur (sans SMTP):

```bash
docker run --rm -p 3000:3000 bravety-live-pro
```

3. Lancer le conteneur avec variables SMTP:

```bash
cp .env.example .env.local
docker run --rm -p 3000:3000 --env-file .env.local bravety-live-pro
```

### Run avec Docker Compose

Run sans SMTP:

```bash
docker compose up --build -d
```

Run avec SMTP depuis `.env.local`:

```bash
cp .env.example .env.local
set -a
source .env.local
set +a
docker compose up --build -d
```

Arreter:

```bash
docker compose down
```

## CI/CD GitHub Actions

Le repository est configure avec 3 workflows:

- `CI` (`.github/workflows/ci.yml`)
- `Deploy Preview (Vercel)` (`.github/workflows/deploy-preview.yml`)
- `Deploy Production (Vercel)` (`.github/workflows/deploy-production.yml`)

### Ce que fait chaque workflow

- CI: lance `npm ci`, `npm run lint`, `npm run build` sur `push` (`main`, `develop`) et sur `pull_request`.
- Preview: deploie automatiquement une version preview Vercel pour chaque PR (hors draft) et poste l'URL en commentaire.
- Production: deploie automatiquement en production Vercel a chaque `push` sur `main` (et manuellement via `workflow_dispatch`).

### Secrets GitHub requis

Dans `Settings > Secrets and variables > Actions`, ajouter:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

### Recuperer les identifiants Vercel

1. Installer et connecter le CLI:

```bash
npm i -g vercel
vercel login
```

2. Depuis la racine du projet:

```bash
vercel link
```

3. Recuperer les valeurs dans `.vercel/project.json`:

- `orgId` -> `VERCEL_ORG_ID`
- `projectId` -> `VERCEL_PROJECT_ID`

4. Recuperer le token personnel:
- Vercel Dashboard > Settings > Tokens -> creer un token -> `VERCEL_TOKEN`

## Maintenance Contenu

- Modifier textes, contacts, services, references dans `lib/site-data.ts`.
- Ajouter/remplacer les medias dans `public/assets/...`.
- Mettre a jour le formulaire/API si vous changez le workflow commercial.

## Notes Projet

- Ce repository utilise une version recente de Next.js avec des changements importants.
- En cas de doute sur une API Next, consulter la documentation locale presente dans `node_modules/next/dist/docs/`.
