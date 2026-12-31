# PRISME — Architecture et organisation du projet

## Carte des dossiers
| Dossier / fichier | Rôle |
|---|---|
| `www/index.html` | Application : écrans, navigation, licence et accès, Documents, Archive, Échanges, annonces, comptes multiples |
| `www/travail.js` | Fichiers de travail, PDF/Word, recherche, menu ☰, synchronisation, messages, cartes scolaires (voir son sommaire) |
| `www/catalogue.js` | Les 8 services et leurs 74 documents (données d'origine). `applyServices()` (index.html) en dérive les services effectifs de l'IEPP |
| `www/config.js` | Réglages : version, essai, adresses (`SYNC_URL`, `ANNOUNCE_URL`) — **valeurs écrites à la fabrication** |
| `www/couleurs.js` | Outil de couleurs (saisie libre, conversions, palettes, mélange) et thème par compte (`ST.theme`), appliqué par `applyTheme()` |
| `www/admin-embed.js` | Zone administrateur (onglet de l'écran d'accès) |
| `www/sw.js`, `manifest.webmanifest` | Fonctionnement hors ligne et installation |
| `sync-serveur/`, `sync-firebase/` | Les deux serveurs de synchronisation au choix (même protocole) |
| `desktop/` | Application ordinateur (Electron : Windows, Mac, Linux) |
| `.github/workflows/build.yml` | Fabrication : version, HTML/ZIP, APK, EXE, Mac, Linux, publication |
| `tools/stamp.sh` | Écrit la version et les adresses dans `config.js` |
| `tests/` | Tests automatiques : `npm test` (Node 18+) |
| `admin/` | **Clé administrateur — jamais sur GitHub** (`.gitignore`) |

## Écrans (navigation)
Barre de navigation : **Documents · Travail · Archive · Échanges · Aide**. Menu ☰ (en haut à droite), par rubriques : *Naviguer, Outils, Année scolaire, Mon compte, Aide* (+ *Version payante* pendant l'essai, et la **nouvelle version** en tête quand une annonce est active).
Écran d'accès (code, essai, restauration, aide, administrateur) : le seul endroit où figure la zone administrateur.

## Données (stockage sur l'appareil)
- `localStorage["iepp3"]` : état du compte connecté (`ST`) : licence, cases cochées, fichiers de travail, reçus, messages, réglages.
- `ST.fnx` (fonctions et fichiers personnalisés, par service) et `ST.svx` (services de l'IEPP : renommés, masqués, créés) : dans l'état du compte, sauvegardés et synchronisés avec ses données.
- `localStorage["iepp3:acct:<compte>"]` : autres comptes de l'appareil (IEPP, Agent…), **sans leur code d'accès**.
- IndexedDB `iepp3` (ou `iepp3-<empreinte>` par compte) : fichiers insérés, photos des cartes (`hide:true`).
- Sauvegarde : fichier JSON (état + fichiers). Jauge d'occupation dans le menu ☰ (limite ~5 Mo de `localStorage`).

## Synchronisation (optionnelle)
Un seul point d'entrée `POST /api/sync` : le **service** envoie son travail et reçoit ses messages ; l'**IEPP** reçoit tout et envoie les relances. Authentification par code d'accès signé (ECDSA). Chiffrement de bout en bout (AES-256-GCM) avec le mot de passe de circonscription. Chaque compte a un emplacement personnel côté serveur (restauration après réinstallation).

## Fabrication et versions
Le numéro (V2.0.x) est calculé par la fabrication et enregistré **seulement après réussite**. La clé de signature Android est dans le coffre privé du dépôt (brouillon de release). Voir `GUIDE-PAS-A-PAS.md`.

## Tests (`npm test`)
Synchronisation + chiffrement + restauration (serveur Node et logique Firebase), comptes multiples, menu et organisation, cartes scolaires.

## Pistes d'évolution (non réalisées)
- Découper `travail.js` en modules (fichiers de travail / synchronisation / cartes) : demande un espace de noms partagé et la mise à jour de `build.yml` et `sw.js`.
- Déplacer l'état volumineux de `localStorage` vers IndexedDB si les volumes dépassent quelques Mo.
- Lancer `npm test` automatiquement avant chaque fabrication.
