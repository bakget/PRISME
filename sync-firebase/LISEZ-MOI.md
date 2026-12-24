# Synchronisation PRISME avec Firebase (alternative au dossier sync-serveur)

Même rôle que `sync-serveur`, mais hébergé chez Google : une Cloud Function + Firestore. L'application n'a rien à changer : vous lui donnez l'adresse de la fonction (variable GitHub `SYNC_URL`).
Chaque appareil s'identifie avec son code d'accès signé ; l'accès direct à Firestore est **interdit** (règles « tout refuser »), seule la fonction y accède.

## Prérequis
- Le forfait **Blaze** (paiement à l'usage, carte bancaire) : les Cloud Functions l'exigent. Le quota gratuit suffit en général pour un usage scolaire ; créez une **alerte de budget** dans la console Google Cloud.
- Node 20 et `npm install -g firebase-tools`, puis `firebase login`.

## Mise en ligne
1. Console Firebase : créez un projet, passez au forfait Blaze, créez la base **Firestore** (mode production). **Choisissez la région** avec soin (elle ne peut plus être changée) ; vérifiez si une région adaptée à vos obligations ARTCI est proposée.
2. Copiez `.firebaserc.example` en `.firebaserc` et mettez l'identifiant de votre projet.
3. `cd functions && npm install && cd ..`  (en cas d'erreur de version : `npm install firebase-admin@latest firebase-functions@latest`)
4. `firebase deploy --only functions,firestore`
5. La commande affiche l'adresse de la fonction `sync` (https://…). Mettez-la dans la variable GitHub `SYNC_URL` (sans `/` final) puis relancez la fabrication, ou saisissez-la dans l'application (Échanges).
6. Test : ouvrir l'adresse dans un navigateur affiche `{"ok":true,"app":"PRISME sync (Firebase)"}`.

La région des fonctions est `europe-west1` par défaut ; pour la changer, créez `functions/.env` avec `FUNCTION_REGION=votre-région` avant le déploiement.

## Limites
- Un service peut envoyer jusqu'à environ 900 Ko de données compressées (limite Firestore de 1 Mo par document). Les signatures et fichiers insérés ne sont pas synchronisés.
- Sans mot de passe de circonscription, les données sont stockées en clair chez Google (visibles des administrateurs de votre projet). Avec le mot de passe (recommandé), elles sont chiffrées sur l'appareil avant l'envoi et illisibles pour Google.
