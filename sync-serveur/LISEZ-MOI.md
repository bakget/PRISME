# Serveur de synchronisation PRISME

Il relie automatiquement les services et l'IEPP : le travail des services arrive chez l'IEPP, et les relances (messages directs) arrivent chez les services.
Aucun compte à créer : chaque appareil s'identifie avec son code d'accès signé par l'administrateur. Un IEPP ne voit que sa circonscription.

## Mise en ligne (une fois)
1. Hébergez ce dossier sur un service Node 18+ ou Docker avec un **disque persistant** (Render, Railway, un VPS…). Fichier `render.yaml` fourni pour Render.
2. Le serveur doit être en **https** (obligatoire pour Android).
3. Dans GitHub > Settings > Secrets and variables > Actions > Variables, ajoutez `SYNC_URL` = l'adresse https du serveur (sans `/` final). Relancez la fabrication : l'adresse est intégrée à l'application.
   Sinon, chaque utilisateur peut la saisir dans l'application : Échanges > Synchronisation automatique.

## Ce qui est stocké
Les documents cochés et les fichiers de travail (texte) de chaque service, et les messages de l'IEPP. Pas les signatures ni les fichiers insérés (PDF, photos).
Avec le **mot de passe de circonscription** défini dans l'application (recommandé), tout est chiffré sur l'appareil avant l'envoi : le serveur ne stocke que du contenu illisible.
Sauvegardez le dossier `storage/` (ou le disque `/data`).

Test : ouvrir l'adresse dans un navigateur doit afficher `{"ok":true,"app":"PRISME sync"}`.
