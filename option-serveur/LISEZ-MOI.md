# Référentiel IEPP — Côte d'Ivoire : accès payant (site + APK)

## 🖥️ Votre serveur dédié
Le projet contient un **serveur dédié clé en main** : `Dockerfile`, `docker-compose.yml` (avec HTTPS automatique), `deploy/install-vps.sh` (installation en une commande), sauvegardes et restauration. Guide pas à pas : **`DEPLOIEMENT.md`**.

## ⚡ Accéder à l'espace administrateur
1. **Où ?** Dans l'application, lien « 🔐 Espace administrateur » sous l'écran d'accès et en bas de la page. Ou directement : `https://ADRESSE-DE-VOTRE-SERVEUR/admin` (ex. `https://iepp-ci.onrender.com/admin`).
2. **Mot de passe ?** C'est la valeur de la variable `ADMIN_PASSWORD` que vous avez définie en mettant le serveur en ligne (Render : onglet Environment). Si vous ne l'avez pas définie, le serveur ne démarre pas.
3. **Rien ne s'affiche ?** L'espace administrateur fait partie du serveur : il n'existe pas dans le fichier HTML seul, ni dans l'APK sans serveur. Le serveur doit être en ligne (voir « Mise en ligne »).
4. Test sur votre PC : `ADMIN_PASSWORD=monmotdepasse node server/server.js`, puis http://localhost:3000/admin

## 💳 Paiement, preuve et validation
**Prix (modifiables dans `/admin` > Réglages)** : un service = 5 000 FCFA pour 1 an, 10 000 FCFA pour 2 ans · toute l'IEPP = 10 000 FCFA pour 1 an, 20 000 FCFA pour 2 ans.

**Ce que fait l'utilisateur** (« Obtenir l'accès ») :
1. Choisit son profil (IEPP ou agent d'un service) et la durée (1 ou 2 ans) : **le montant à payer s'affiche automatiquement**.
2. Choisit son moyen de paiement : **Wave** (07 09 13 45 97, lien marchand BAK_DEV_APPLI + QR code), **Orange Money** (07 09 13 45 97, lien OM Business + QR code) ou **MTN Money** (05 46 15 40 67). Boutons « Copier le numéro » et « Copier le montant ».
3. Paie, puis envoie : son nom, son téléphone, la **référence (ID) de la transaction** et la **capture d'écran** du paiement.

**Ce que fait l'administrateur** (`/admin` > Demandes) : voit le montant attendu, la durée, la méthode, la référence et la **capture** (clic pour agrandir), compare avec son relevé Wave / Orange / MTN, puis **valide** (le code est généré) ou **rejette** avec un motif. Une alerte signale une référence de transaction déjà utilisée. Le code n'est donné à l'utilisateur qu'après cette validation.

⚠ **À vérifier une fois :** le lien Wave est ouvert avec le montant ajouté (`?amount=...`). Si Wave ne pré-remplit pas le montant, l'utilisateur le saisit lui-même (il est affiché en gros et copiable). Le lien Orange Money ne pré-remplit pas le montant : même principe. Le QR code Wave de votre capture est un QR « paiement sur place » (adresse qr.wave.com).

## 💾 Vos données restent intactes (désinstallation, réinstallation, mise à jour)
- **Aucune identification d'appareil** : l'application s'installe sur autant d'appareils que vous voulez (téléphone, PC…). Tant que le code d'accès est valable pour l'année, il fonctionne.
- Les cases cochées et l'archive sont enregistrées **sur le serveur, rattachées à la circonscription**, pas au téléphone. Après désinstallation / réinstallation / mise à jour, il suffit de ressaisir **le même code** : tout est retrouvé.
- Les données ne disparaissent que si l'utilisateur les remet lui-même à zéro (voir « Archive »).
- Seule exception : des modifications faites hors-ligne et **pas encore synchronisées** seraient perdues si l'application est désinstallée avant le retour d'internet.
- **Renouvellement** pour la nouvelle année : « Obtenir l'accès » > IEPP > « Renouvellement » + code circonscription (CI-XXXXX) : l'ancienne circonscription et ses données sont conservées. Les services refont leur demande avec le code circonscription habituel.
- ⚠ Pour que ces données survivent à un redémarrage du serveur, l'hébergeur doit avoir un **disque persistant** (Render : disque monté sur `/data`, déjà prévu dans `render.yaml`), et vous devez **sauvegarder** régulièrement le dossier de données (`db.json`, `files/`, `proofs/`).

## 🗄️ Archive des travaux (année scolaire 2026 - 2027)
- Onglet **Archive** : chaque utilisateur dépose les fichiers des travaux de l'année (PDF, photos, Word, Excel, PowerPoint, texte ; 10 Mo par fichier ; 300 Mo par circonscription), avec titre et document concerné.
- Les fichiers sont classés par **année scolaire** (septembre à août) : « 2026 - 2027 », puis « 2027 - 2028 »… On peut consulter les années précédentes.
- Un agent voit et gère l'archive de **son service** ; l'IEPP voit celle de **tous les services** de sa circonscription.
- **Nouvelle année** : le bouton « Clôturer l'année et remettre à zéro » (dans Archive, ou en bas de la page) enregistre si on le souhaite un **bilan** de l'année (documents réalisés, exportable en CSV), puis remet les cases à zéro. Les fichiers archivés ne sont **jamais** supprimés par cette action.

## 📴 Fonctionnement avec ou sans internet (Android et PC)
**Sans internet, ça marche :**
- ouvrir l'application (même après redémarrage du téléphone ou du PC) ;
- consulter tous les documents de son service (ou de tous les services pour l'IEPP) ;
- cocher / décocher les documents, voir la progression et le tableau de suivi ;
- rechercher, filtrer les pièces essentielles, exporter en CSV, imprimer.

**Synchronisation automatique :** les modifications faites sans internet sont gardées sur l'appareil, puis envoyées toutes seules dès le retour de la connexion (et toutes les minutes, ou en rouvrant l'application). Un bandeau indique l'état : 🟢 en ligne et synchronisé · 🔄 synchronisation · 🟠 hors-ligne (nombre de modifications en attente). Si deux personnes modifient le même document, **la modification la plus récente gagne**.

**Internet est nécessaire pour :** activer un code (une seule fois après chaque installation), demander un accès / payer, voir le travail des autres services chez l'IEPP (il apparaît dès que les agents ont synchronisé), et l'espace administrateur.

**Limites à connaître :** hors-ligne, la révocation d'un code par l'administrateur n'est effective qu'au prochain retour d'internet ; l'accès hors-ligne s'arrête à la date d'expiration du code. Le travail de plusieurs personnes ne peut se regrouper que par le serveur : sans aucune connexion, chaque appareil ne voit que ses propres modifications.

## Comment ça marche : Administrateur → IEPP → Services
**1. L'IEPP (chef de circonscription)**
- Ouvre l'application > « Obtenir l'accès » > « L'IEPP » : choisit sa circonscription, paie son code (Mobile Money) et envoie la référence de la transaction.
- Vous validez dans `/admin`. Le système crée la **circonscription** (ex. `CI-WXP58`) et génère le code de l'IEPP.
- L'IEPP voit **tous les services** de sa circonscription : un tableau de suivi (avancement de chaque service, agents activés), qui a coché quoi et quand. Il peut aussi cocher dans n'importe quel service.

**2. Les services : un code d'accès par service et par circonscription**
- L'IEPP voit dans son tableau tous les services de sa circonscription, avec l'état de chacun : 🔑 code actif (et le nom du titulaire), ⏳ code demandé (validation en cours) ou « service non souscrit ».
- L'IEPP donne son **code circonscription** au responsable d'un service. Celui-ci : « Obtenir l'accès » > « Agent d'un service », saisit le code circonscription (le nom de l'IEPP s'affiche pour confirmer), choisit **son service**, paie le code du service et envoie la référence.
- Vous validez dans `/admin` (vous voyez : service, circonscription de rattachement, référence de paiement). Le code est remis au service.
- **Un seul code actif par service dans une circonscription** : une 2e demande pour le même service est refusée tant que le code est actif. Pour le remplacer, désactivez l'ancien code dans l'onglet Codes.
- Le code d'un service s'utilise sur autant d'appareils que nécessaire (aucune identification d'appareil) pour que toute l'équipe du service travaille. Il ne donne accès qu'à **ce service** : l'équipe ne peut cocher que ses propres documents. Son travail apparaît chez l'IEPP.

**3. Cloisonnement** : une circonscription ne voit jamais le travail d'une autre. Les agents d'un même service d'une circonscription partagent le même suivi.

## Espace administrateur : `https://VOTRE-SITE/admin`
- **Demandes** : valider / rejeter, avec le type (IEPP ou agent), le service et la circonscription de rattachement (alerte si une référence de paiement est réutilisée)
- **Services** : ajouter, modifier, supprimer un service et ses documents (le catalogue de départ contient les 8 services). Un nouveau service apparaît tout de suite dans les circonscriptions et dans le formulaire de demande.
- **Circonscriptions** : liste, nombre d'agents par circonscription
- **Codes** : désactiver, réactiver (valable 1 ou 2 ans selon le paiement)
- **Réglages** : les 4 prix, les numéros et liens de paiement Wave / Orange Money / MTN, le nom du marchand, les instructions, la devise

## Mise en ligne (obligatoire : un site statique ne suffit plus, il faut ce petit serveur)
1. Envoyez ce dossier sur GitHub.
2. Sur render.com : « New > Blueprint », choisissez votre dépôt (fichier `render.yaml` fourni). Définissez la variable **ADMIN_PASSWORD** (mot de passe fort, 8 caractères minimum). Gardez le disque : il conserve les demandes et les codes.
   Autres hébergeurs possibles : Railway, un VPS ou o2switch/Node. Commande : `ADMIN_PASSWORD=xxxx node server/server.js`
3. Vous obtenez une adresse https. Allez sur `/admin`, onglet Réglages : saisissez votre prix et votre numéro Mobile Money.

## APK Android
1. Ouvrez `www/config.js` et mettez l'adresse du serveur : `window.API_BASE = "https://iepp-ci.onrender.com";`
2. Sur GitHub : Actions > « Build & Package IEPP Côte d'Ivoire » > Run workflow, puis téléchargez `app-debug.apk`.
3. Même code d'accès pour le site et l'APK. Une fois activé, le contenu reste consultable hors-ligne jusqu'à expiration.

## À savoir
- La validation est manuelle (vous vérifiez le paiement). Un paiement entièrement automatique demande un compte marchand (CinetPay, Wave Business, Orange Money Marchand…) : possible à ajouter ensuite.
- Sauvegardez régulièrement le fichier `storage/db.json` (ou `/data/db.json` sur Render) : il contient les demandes et les codes.
- Test en local : `ADMIN_PASSWORD=monmotdepasse node server/server.js` puis http://localhost:3000 et http://localhost:3000/admin

## Si l'écran affiche « Serveur injoignable »
Le site/l'APK a besoin de son serveur pour afficher les prix et valider les codes. Si le serveur n'est pas joignable, un encadré rouge apparaît avec un champ : saisissez l'adresse de votre serveur (ex. `https://iepp-ci.onrender.com`) puis « Enregistrer l'adresse ». Les 8 services restent toujours visibles dans la liste. Pour que ce soit automatique, mettez l'adresse dans `www/config.js` (`window.API_BASE`).

## Utiliser l'application sur Android et sur PC
- **Même application partout** : téléphone, tablette et ordinateur utilisent le même code d'accès et voient le même travail.
- **PC / Mac (Chrome ou Edge)** : ouvrez l'adresse du site, puis cliquez sur l'icône d'installation à droite de la barre d'adresse (ou menu ⋮ > « Installer Référentiel IEPP »). L'application s'ouvre dans sa propre fenêtre. Raccourci : touche `/` pour chercher un document.
- **Android** : deux solutions. (1) Chrome > menu ⋮ > « Installer l'application ». (2) Installer le fichier **APK** (voir ci-dessous).
- **iPhone** : Safari > Partager > « Sur l'écran d'accueil ».
- Affichage adapté : 2 colonnes sur grand écran, 1 colonne sur téléphone, onglets des services toujours accessibles, grandes zones tactiles.
- Hors-ligne : l'application s'ouvre sans internet et affiche le dernier contenu chargé ; cocher un document demande internet.

## Obtenir l'APK en un clic (adresse du serveur incluse automatiquement)
1. Sur GitHub : Settings > Secrets and variables > Actions > onglet **Variables** > New repository variable : nom `SERVER_URL`, valeur `https://VOTRE-SERVEUR` (sans `/` final).
2. Onglet Actions > « Build & Package IEPP Côte d'Ivoire » > Run workflow.
3. Téléchargez l'artefact `iepp-cote-divoire-apk` (contient `app-debug.apk`) et l'artefact `iepp-cote-divoire` (zip + html).
4. Sur Android : ouvrez l'APK et autorisez « sources inconnues ».
