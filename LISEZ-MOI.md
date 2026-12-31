> 👉 **Pour tout mettre en ligne dans l'ordre : voir `GUIDE-PAS-A-PAS.md`.**

# PRISME — Plateforme de Ressources de l'IEPP pour les Services, Missions et Écoles (Côte d'Ivoire)

Application **100 % sans serveur**.

Aucun serveur, aucun hébergement, aucun abonnement technique. Tout fonctionne **sur l'appareil**, avec ou sans internet.

## Les 3 fichiers livrés
| Fichier | À quoi il sert |
|---|---|
| **`PRISME.html`** | L'application complète en un seul fichier : double-clic sur PC, aucune installation, fonctionne sans internet. À donner aux utilisateurs. |
| **`PRISME.zip`** | Le projet complet (ce dossier) : application, **zone administrateur** (`admin/` : l'outil autonome + votre fichier de clé), installateur Windows, APK Android, guide. À envoyer sur GitHub (sauf `admin/`). |
| **`build.yml`** | Le « robot » GitHub, à placer dans le dépôt sous `.github/workflows/build.yml` (déjà inclus dans le zip). Il fabrique tout seul le HTML, le ZIP, l'installateur Windows et l'APK, **et** crée la clé Android. **Aucun autre fichier de workflow n'existe.** |

## Les fichiers produits ensuite
| Fichier | Pour qui | Usage |
|---|---|---|
| `PRISME.html` | Utilisateurs (PC) | Double-clic : s'ouvre dans le navigateur, fonctionne hors-ligne |
| `PRISME-V….zip` | Utilisateurs (PC) | Contient le fichier HTML + une notice ; pratique à envoyer par WhatsApp |
| Installateur Windows `.exe` | Utilisateurs (PC) | Vrai programme installable (icône sur le bureau) — fabriqué par GitHub |
| `app-debug.apk` | Utilisateurs (Android) | Application à installer sur le téléphone — fabriquée par GitHub |
| `admin/PRISME-admin-generateur.html` | **Vous seul** | Génère les codes d'accès. **Ne le diffusez jamais.** |

## Comment un utilisateur obtient son accès
1. Il ouvre l'application > **Obtenir l'accès** : le **montant se remplit automatiquement** selon son profil et la durée.
2. Il paie par **Wave**, **Orange Money** ou **MTN Money** (numéros, liens et QR codes affichés), puis saisit la **référence (ID) de la transaction** et joint la **capture d'écran**.
3. Il choisit **Envoyer par WhatsApp** (vers **+225 07 09 13 45 97**) ou **Envoyer par e-mail** (vers **bakayokosoualiho45@gmail.com**) : le destinataire est **déjà renseigné** et le message est pré-écrit (il contient une ligne technique `[REQ1:…]` à ne pas modifier). Il joint ensuite la **capture d'écran** avec le bouton « 📎 Envoyer la capture de paiement » (sur ordinateur, la capture est enregistrée puis à joindre au message).
4. Vous vérifiez le paiement sur votre relevé et la capture.
5. Vous ouvrez le **générateur de codes**, collez le message (reçu par WhatsApp ou par e-mail) : le formulaire se remplit et **contrôle le montant**. Vous cliquez **Générer le code**, puis **Envoyer par WhatsApp** : l'utilisateur reçoit son code.
6. Il le colle dans « J'ai un code » : accès immédiat, **sans internet**.

**Prix** : un service = 5 000 FCFA (1 an) / 10 000 FCFA (2 ans) · toute l'IEPP = 10 000 FCFA (1 an) / 20 000 FCFA (2 ans).

## 🔐 La zone administrateur (dans l'application)
Dans l'application, sur l'**écran d'accès**, un onglet **🔐 Administrateur** se trouve à côté de **🆘 Aide** (et un bouton « 🔐 Espace administrateur » en bas de l'application). Il contient tous vos outils : créer les codes d'accès, le registre, les annonces de mise à jour, la vérification d'un code.
- **Pour l'ouvrir, il faut DEUX choses** : votre **fichier de clé** `admin/cle-administrateur-PRISME.json` et votre **mot de passe**. Un utilisateur qui clique sur l'onglet voit seulement la demande du fichier : sans votre clé, il ne peut rien créer, même avec un mot de passe.
- **Première utilisation sur un appareil** : choisissez le fichier de clé, saisissez le mot de passe. Cochez « Mémoriser la clé sur cet appareil » : ensuite, **le mot de passe seul suffit** sur cet appareil. Sur un téléphone, envoyez-vous d'abord le fichier de clé (WhatsApp à vous-même, Google Drive…).
- Le **registre des codes** et l'**historique des annonces** sont enregistrés **sur l'appareil où vous travaillez** (téléphone, PC ou fichier autonome : chacun a le sien). Utilisez « 💾 Sauvegarder le registre » / « Restaurer » pour les copier d'un appareil à l'autre.
- La clé n'est **jamais** dans l'application des utilisateurs : seul le code de l'outil y est. Gardez `admin/` privé (il n'est pas envoyé sur GitHub).
- Le fichier `admin/PRISME-admin-generateur.html` fait la même chose en fichier autonome. **Il ne contient aucune clé** : lui aussi demande le fichier de clé (une fois, puis mémorisation) et le mot de passe.

## 🔑 Changer le mot de passe administrateur (à tout moment)
Dans la zone administrateur (dans l'application ou dans l'outil autonome), onglet **🔑 Sécurité** :
1. Saisissez votre **mot de passe actuel**, puis le **nouveau** (2 fois). Le bouton « 🎲 Générer un mot de passe fort » en propose un.
2. Règles : 10 caractères minimum avec des chiffres (ou 16 lettres sans chiffre) ; pas de mot courant, ni votre nom, ni vos numéros de téléphone.
3. Un **nouveau fichier de clé** `cle-administrateur-PRISME.json` est enregistré. Votre clé n'a pas changé : **les codes déjà délivrés restent valables**, et il n'y a rien à refabriquer.
4. **Supprimez tous les anciens exemplaires du fichier de clé** (dossier `admin/` du zip, WhatsApp, Drive, e-mails) : l'ancien mot de passe les ouvrirait encore. Sur vos autres appareils, choisissez le **nouveau** fichier.
- **Le mot de passe initial** de la livraison (`E86F-XJKU-452V`) figure dans une conversation : **changez-le dès la première utilisation** (un avertissement s'affiche tant que ce n'est pas fait).
- ⚠ **Un mot de passe oublié ne peut pas être retrouvé** : sans lui, plus aucun code ne peut être créé. Notez-le en lieu sûr, et gardez une copie du fichier de clé.
- Même onglet : **« ⬇ Exporter mon fichier de clé »** (copie de secours ou pour un autre appareil) et **« Oublier la clé sur cet appareil »**.

## Le générateur de codes (administrateur)
- Mot de passe initial : fourni avec la livraison — **notez-le** et gardez le fichier privé (clé de signature protégée par ce mot de passe).
- Onglet **Nouveau code** : colle la demande WhatsApp, vérifie, génère. Pour une **IEPP**, une **circonscription** (code `CI-XXXXX`) est créée ; l'IEPP communique ce code à ses services. Pour un **service**, saisissez le code circonscription fourni par l'agent.
- Onglet **Registre** : tous les codes délivrés (qui, quand, montant, validité), export CSV, **sauvegarde / restauration du registre** (⚠ le registre est enregistré dans votre navigateur : **sauvegardez-le régulièrement**).
- Onglet **Vérifier un code** : contrôle l'authenticité et la validité de n'importe quel code.
- **Renouvellement** : générez un nouveau code avec **le même code circonscription** (et le même service) : les données de l'utilisateur sont conservées.

## Données : où sont-elles, comment ne pas les perdre
- Cases cochées, bilans et **archive des fichiers** sont stockés **sur l'appareil**.
- **Sauvegarde** (onglet **Échanges**) : crée un fichier avec le code, les cases cochées, les bilans et les fichiers d'archive. Gardez-le ailleurs (WhatsApp à soi-même, Google Drive, clé USB). L'application rappelle de sauvegarder tous les 30 jours.
- **Après désinstallation / nouvel appareil** : « Restaurer » dans l'écran d'accès, choisir le fichier de sauvegarde : tout est retrouvé. **Sans sauvegarde, une désinstallation efface les données** (sans serveur, il n'existe aucune copie ailleurs).
- Un **même code** peut être utilisé sur plusieurs appareils (aucune identification d'appareil), tant qu'il est valable.

## Travail des services chez l'IEPP (sans serveur)
- Un **service** : onglet **Échanges** > « Envoyer mon travail à l'IEPP » : crée un fichier (option : avec les fichiers d'archive) à transmettre à l'IEPP par WhatsApp ou e-mail.
- L'**IEPP** : onglet **Échanges** > « Recevoir le travail des services » : importe les fichiers ; le tableau de suivi (avancement de chaque service, date du dernier envoi) se met à jour.
- Les fichiers sont **contrôlés** : un fichier d'une autre circonscription, falsifié ou hors période est refusé.

## Archive et nouvelle année
- Onglet **Archive** : dépôt de fichiers (PDF, photos, Word, Excel…) classés par **année scolaire** (« 2026 - 2027 », septembre à août), export **ZIP** de toute une année.
- **Clôturer l'année** : enregistre un bilan (exportable en CSV) puis remet les cases à zéro, **par l'utilisateur lui-même**. Les fichiers archivés ne sont jamais supprimés par cette action.

## Fabriquer le .exe, l'APK, le HTML et le ZIP (GitHub, gratuit)
1. Créez un compte sur github.com et un **nouveau dépôt privé**. Envoyez-y le contenu de ce dossier (décompressé) **sans** le dossier `admin/` (déjà exclu par `.gitignore`). Si vous ne voyez pas le dossier `.github`, ajoutez `build.yml` à la main : « Add file > Create new file », nom `.github/workflows/build.yml`, puis collez le contenu.
2. Onglet **Actions** > « Build & Package PRISME » > **Run workflow** (laissez le champ « version » **vide**).
3. Au bout de quelques minutes, téléchargez les résultats : `prisme-html-zip` (`PRISME-V2.0.1.html` et `PRISME-V2.0.1.zip`), `prisme-windows` (`PRISME-V2.0.1-Installation.exe`), `prisme-apk` (`PRISME-V2.0.1.apk`). Si le dépôt est public, une « Release » avec ces fichiers est aussi créée.
4. Si le build échoue à l'étape « Numéro de version » avec une erreur 403, ouvrez **Settings > Actions > General > Workflow permissions** et choisissez **Read and write permissions**, puis relancez.
5. Android : ouvrez l'APK et autorisez « sources inconnues ». PC : lancez l'installateur `.exe`, ou ouvrez le HTML.

## 🔢 Numéro de version automatique (V2.0.1, V2.0.2, V2.0.3…)
- Le fichier `VERSION` (à la racine) contient la **dernière version fabriquée** (au départ `V2.0.0`). **À chaque fabrication, le build passe tout seul à la suivante** (V2.0.1, puis V2.0.2…), l'écrit dans `VERSION`, et applique ce numéro à l'application, à l'installateur Windows et à l'APK (nom des fichiers compris). Vous n'avez rien à modifier à la main.
- Pour passer à un autre numéro (ex. **V2.1.0**) : Actions > Run workflow > champ « version » = `V2.1.0`. Les builds suivants continueront à partir de là (V2.1.1…).
- **Le build s'arrête avec un message clair** si le fichier `VERSION` manque ou est invalide, si le numéro saisi n'a pas le format `V2.1.0`, ou s'il n'est pas **supérieur** à la version actuelle.
- Chaque application affiche sa version (pied de page et Aide).

## 📢 Annonces de mise à jour
**Ce que voient les utilisateurs** : une **affiche orange en haut de l'application** (et sur l'écran d'accès) : « Nouvelle version disponible — votre version V2.0.0 → V2.0.5 », votre message, et les boutons de téléchargement (APK, ZIP, installateur). Il n'y a **aucun bouton pour la fermer**.
- **Sans annonce, aucune affiche.** L'affiche reste tant que la version installée est **inférieure** à la version annoncée. **Dès que l'utilisateur installe la mise à jour, elle disparaît toute seule** et ne revient qu'avec une **nouvelle** annonce.
- Les utilisateurs ne peuvent **ni créer ni modifier** l'annonce : seuls les **liens** sont cliquables. L'annonce est **signée avec votre clé** : une annonce falsifiée ou publiée par quelqu'un d'autre est refusée par l'application.

**Comment vous publiez une annonce (administrateur uniquement)** :
1. Faites la mise à jour (build) et mettez les fichiers APK / ZIP / .exe en ligne sur un lien **https public** (Google Drive en « toute personne disposant du lien », Mega, votre site…).
2. Ouvrez `admin/PRISME-admin-generateur.html` > onglet **📢 Annonce de mise à jour** : saisissez la **version** (ex. V2.0.5), le **message** et les **liens** > **Créer l'annonce**.
3. Cliquez **⬇ Télécharger annonce.json** et déposez ce fichier à l'adresse d'annonce (voir ci-dessous). Vous pouvez aussi **diffuser par WhatsApp** le message avec le **code d'annonce** (`ANN.…`).
4. **Retirer l'annonce** (même onglet) fait disparaître l'affiche chez tout le monde. Un historique est conservé (pensez à sauvegarder le registre).

**Mise en place unique de l'adresse d'annonce** (pour que l'affiche apparaisse toute seule chez les utilisateurs connectés à internet) :
1. Créez sur GitHub un dépôt **public** nommé `prisme-annonces` (il ne contient que le message signé, rien de secret) et déposez-y `annonce.json`.
2. L'adresse est `https://raw.githubusercontent.com/VOTRE-COMPTE/prisme-annonces/main/annonce.json`.
3. Dans votre dépôt principal : **Settings > Secrets and variables > Actions > Variables > New repository variable** : nom `ANNOUNCE_URL`, valeur = cette adresse. Relancez le build : elle est intégrée à l'application.
4. Pour chaque nouvelle annonce, remplacez simplement le fichier `annonce.json` du dépôt `prisme-annonces`.
L'application vérifie l'annonce au démarrage puis toutes les 3 heures (quand il y a internet) ; une annonce déjà reçue reste affichée **même hors-ligne**. **Sans adresse configurée**, l'utilisateur peut coller le code `ANN.…` dans **Aide > Mises à jour**.

⚠ Seules les applications **qui contiennent déjà cette fonction** (version V2.0.0 et suivantes) peuvent recevoir des annonces : les installations plus anciennes doivent être mises à jour une première fois manuellement.

## 🔑 Signature Android (indispensable pour que la mise à jour de l'APK conserve les données)
Sans clé de signature fixe, chaque nouvelle version d'APK refuse de s'installer par-dessus l'ancienne : l'utilisateur devrait désinstaller et **perdrait ses données**. À faire **une seule fois** :
1. GitHub > **Actions** > « Build & Package PRISME » > **Run workflow** > **cochez « Créer la clé Android »** (laissez « version » vide) > Run workflow. (Seule la clé est créée dans ce cas.)
2. Ouvrez l'exécution terminée : la page affiche 3 valeurs. Dans **Settings > Secrets and variables > Actions > New repository secret**, créez les secrets `ANDROID_KEY_ALIAS`, `ANDROID_KEYSTORE_PASSWORD` et `ANDROID_KEYSTORE_BASE64` avec ces valeurs, puis **supprimez cette exécution**.
3. **Conservez ces 3 valeurs en lieu sûr** : si la clé est perdue, les utilisateurs devront désinstaller l'application pour installer la suite.
Sans ces secrets, le build produit un APK **de test** (`PRISME-V…-test.apk`) avec un avertissement.

## 🆘 Zone d'aide
- Onglet **🆘 Aide** dans l'application, et onglet **Aide** sur l'écran d'accès (pour ceux qui n'arrivent pas à entrer).
- **12 questions fréquentes** avec réponses, avec recherche (code refusé, code expiré, paiement sans code, sauvegarde, réinstallation, mise à jour…).
- **Demander de l'aide** : l'utilisateur choisit le type de difficulté (installation, code, paiement, documents, archive, sauvegarde, échanges, mise à jour, autre), décrit son problème, peut joindre une **capture d'écran**, et l'envoie par **WhatsApp** (+225 07 09 13 45 97) ou **e-mail** (bakayokosoualiho45@gmail.com). Les **informations techniques** (version de l'application, appareil, profil, circonscription, validité du code) sont ajoutées automatiquement.

## Logo et icône
Le logo PRISME est dans `www/logo-prisme.jpg` (en-tête) et `www/logo-prisme-complet.jpg` (écran d'accueil). Les icônes sont `www/icon-192.png`, `www/icon-512.png` (installation navigateur), `desktop/build/icon.png` (Windows) et `assets/icon-*.png` (Android, y compris l'icône adaptative). Pour changer de logo, remplacez ces fichiers (mêmes noms) puis relancez le workflow.

## Personnalisation (éditeur de texte, puis relancer le workflow)
- `www/config.js` : WhatsApp et e-mail de l'administrateur (`ADMIN_WHATSAPP`, `ADMIN_EMAIL`), mention du développeur affichée au pied de l'application (`DEVELOPER`), prix, numéros et liens de paiement.
- `www/catalogue.js` : services et documents (ajouter / modifier). Un code ne fonctionne que pour un service présent dans l'application.
- Ne modifiez pas `ADMIN_PUBLIC_KEY` : il vérifie vos codes.

## Ce que « sans serveur » change (à connaître)
- **Pas d'annulation à distance** : un code ne peut pas être désactivé ; il expire à sa date.
- **Un code peut être partagé** (aucune identification d'appareil, aucun contrôle central).
- **Pas de contrôle d'unicité par service** : c'est votre registre qui vous prévient d'un doublon.
- L'IEPP voit le travail des services **uniquement via les fichiers envoyés**, pas en temps réel.
- Les données ne vivent que sur l'appareil + les sauvegardes de l'utilisateur.
- L'expiration repose sur la date de l'appareil (un recul de plus de 2 jours est détecté et bloqué).

## Option : version avec serveur
Le dossier `option-serveur/` contient la version précédente (serveur, validation en ligne, archive centralisée). Elle n'est pas nécessaire pour la version sans serveur.

## 🧰 Onglet « Travail » : fonctions et fichiers de travail
- Chaque service a ses **fonctions** (ex. Direction : courrier, conseils de direction, rapports DRENA…). Chaque document du référentiel devient un **fichier de travail** avec ses colonnes utiles (`www/travail.js`, sections `P` et `FN` modifiables).
- Pour chaque fichier : **modifier** (cellules, titre), **ajouter / supprimer une ligne**, **importer un CSV**, **enregistrer**, **aperçu avant impression**, **imprimer**, **PDF** (créé sur l'appareil), **Word** (.doc), **Excel (CSV)**, **archiver / remettre en cours**, **effacer le contenu**, **supprimer**, **insérer des fichiers de travail** (PDF, Word, Excel, photos…, aussi visibles dans l'onglet Archive).
- Un fichier vide s'imprime comme **formulaire vierge** (15 lignes). Les fichiers de travail sont inclus dans la **sauvegarde** et la restauration.
- Sur téléphone, l'impression directe dépend de l'appareil : utilisez **PDF** puis imprimez ou partagez le fichier.

## 📲💻 Appareils pris en charge
| Appareil | Fichier à fournir |
|---|---|
| Téléphone et **tablette Android** | `PRISME-V….apk` |
| **PC Windows** | `PRISME-V…-Installation.exe` |
| **Mac** (Intel et Apple) | `PRISME-V…-Mac.dmg` (non signé : au premier lancement, clic droit > Ouvrir) |
| **Linux** | `PRISME-V…-Linux.AppImage` |
| **Tout appareil**, dont iPhone et iPad | `PRISME.html` ouvert dans le navigateur, ou le dossier `www/` publié en ligne (https) puis « Ajouter à l'écran d'accueil » |
- L'affichage s'adapte au téléphone, à la tablette (2 colonnes) et à l'ordinateur.
- Sur Android, « Imprimer » ouvre le PDF dans le menu de partage (choisir Imprimer ou Enregistrer). Sur ordinateur, la fenêtre d'impression s'ouvre.
- Pas d'application iPhone/iPad installable : elle exigerait un compte Apple Developer payant et un Mac.
- Les jobs Mac et Linux sont facultatifs : s'ils échouent, le build Windows, Android, HTML et ZIP n'est pas bloqué.

## 🔄 Synchronisation automatique services ↔ IEPP
- Deux options de serveur, au choix : `sync-serveur/` (Node/Docker, hébergeur quelconque) ou `sync-firebase/` (Firebase : Cloud Function + Firestore, forfait Blaze requis ; voir son LISEZ-MOI.md). Ajoutez la variable GitHub `SYNC_URL` (https) puis relancez la fabrication, ou saisissez l'adresse dans Échanges > Synchronisation automatique.
- **Services** : documents cochés et fichiers de travail envoyés automatiquement (à l'ouverture, toutes les 3 minutes, après chaque modification, au retour d'internet). Les messages de l'IEPP arrivent dans « 📬 Messages de l'IEPP » (Échanges), avec un bandeau et un compteur.
- **IEPP** : onglet Travail > « 👁 Reçus » : tout le travail des services en consultation seule (lecture, aperçu, impression, PDF, Word, CSV). Les services en retard sont signalés ; bouton « 📣 Relancer » : message dans l'application, WhatsApp, e-mail ou copie.
- Sans internet, tout fonctionne et se synchronise au retour du réseau. Les codes d'essai ne synchronisent pas.
- Non synchronisés : signatures, cachets et photos des cartes scolaires (données d'élèves). L'envoi par fichier reste possible (Échanges).
- **Chiffrement (recommandé)** : dans Échanges > Synchronisation automatique, l'IEPP génère un « mot de passe de circonscription » (🎲) et le communique aux services par un canal sûr. Données et messages sont chiffrés (AES-256) sur l'appareil avant l'envoi : le serveur ne voit que du contenu illisible. Mot de passe perdu = données du serveur irrécupérables. Il n'est pas inclus dans les sauvegardes.

## 💾 Conservation des données
- Mises à jour et réinstallations : les données restent (Android : sauvegarde Google + question « Conserver les données » à la désinstallation ; Windows/Mac/Linux : conservées ; avec le serveur : retrouvées à la première synchronisation).
- Seul l'utilisateur peut les effacer : Échanges > « Réinitialiser mes données ».
- La fabrication Android **échoue** sans clé de signature stable (voir `GUIDE-PAS-A-PAS.md`, partie 1), car sinon les mises à jour obligeraient à désinstaller et feraient perdre les données.

## ☰ Menu principal
Bouton des **trois traits** (en haut à droite, toujours visible) : ouvre un menu avec le profil et la validité de l'accès, puis Documents, Travail, Travail reçu des services (IEPP), Archive, Échanges, Messages de l'IEPP (compteur), Recherche rapide, Synchroniser maintenant, Sauvegarde, Nouvelle version disponible, Aide, Passer à la version payante (essai), Changer de code, Espace administrateur, Réinitialiser mes données. La version installée est rappelée en bas.

## 🚪 Se déconnecter
Menu ☰ > **Se déconnecter** (dernière entrée, en rouge) : verrouille l'application et affiche l'écran d'accès. **Les données ne sont pas effacées** et la synchronisation s'arrête. Pour reprendre : saisir de nouveau son code d'accès (essai gratuit : bouton « ▶ Reprendre mon essai gratuit »). « Changer de code d'accès » reste disponible pour passer à un autre code.

## 🔐 Zone administrateur
L'onglet **🔐 Administrateur** n'existe que sur l'**écran d'accès** (là où l'on saisit le code). Il n'y a aucun bouton « Espace administrateur » dans le reste de l'application (pied de page, menu ☰). Pour l'ouvrir alors que l'application est déjà ouverte : menu ☰ > « Changer de code d'accès » ou « Se déconnecter ». Elle exige le fichier de clé et le mot de passe de l'administrateur. Le générateur autonome `admin/PRISME-admin-generateur.html` reste inchangé.

## 🔁 Plusieurs comptes sur un même appareil (IEPP et Agent)
- On peut se connecter en **IEPP**, puis **Se déconnecter / changer de compte** (menu ☰), puis saisir le code d'accès d'un **Agent** (service), et inversement.
- **Il faut le code d'accès de chaque compte** : sans le code d'un compte, impossible d'y entrer. Se reconnecter au même compte exige aussi son code.
- **Chaque compte garde ses propres données** (documents, fichiers de travail, fichiers insérés, messages, mot de passe de synchronisation) : rien n'est effacé ni mélangé quand on change. L'écran d'accès liste les comptes présents sur l'appareil, avec un bouton « Retirer » (qui efface les données de ce compte).
- Le mot de passe de circonscription est repris automatiquement entre comptes de la même circonscription. L'essai gratuit ne se combine pas avec d'autres comptes.
- La sauvegarde et la synchronisation concernent le compte connecté.

## 🪪 Cartes scolaires des élèves (service Scolarité et Statistiques)
Intégré au document **« Cartes scolaires et listes de classe »** (onglet Travail > Scolarité > Registre et inscriptions) : le fichier a les colonnes du modèle `liste_eleves.csv` (Nom, Prénoms, Matricule, Classe, École, IEPP, Année scolaire, Photo).
- **Remplir la liste** : saisie, **⬆ Importer un CSV** (le modèle `liste_eleves.csv`, UTF-8 ou Excel/Windows-1252 ; colonnes reconnues par leur nom, dans n'importe quel ordre) ou **📥 Reprendre le registre matricule** (sépare « NOM Prénoms »).
- **⬇ Modèle liste_eleves.csv** : télécharge le fichier modèle.
- **🪪 Ouvrir les cartes** : aperçu des cartes 85,6 × 54 mm (10 par page A4), choix de la **classe**, de la **couleur** (7 teintes + libre) et du **modèle** (Classique, Bande latérale, Moderne), école / IEPP / année par défaut quand la colonne est vide.
- **📷 Ajouter les photos** : sélection multiple ; chaque photo est retrouvée par la colonne « Photo », le matricule ou « NOM Prénoms ». On peut aussi toucher une photo dans l'aperçu. Les photos sont réduites (480 px) et gardées sur l'appareil (comprises dans la sauvegarde, pas dans l'Archive ni la synchronisation).
- **🖨 Imprimer** (ordinateur) ou **💾 Enregistrer les cartes** (téléphone : fichier à ouvrir dans le navigateur puis imprimer ou « Enregistrer en PDF »). **📊 Exporter la liste CSV** au format du modèle.

## 🧭 Organisation de l'application
- **Menu ☰ par rubriques** (Naviguer, Outils, Année scolaire, Mon compte, Aide) : il reprend les actions qui étaient en pied de page (code d'accès, installation, nouvelle année). Pied de page épuré.
- **Travail** : les fonctions sont des accordéons avec compteur « n/m créé(s) » (la première est ouverte, la recherche ouvre celles qui correspondent) ; les signatures et le cachet sont repliés en bas.
- **Échanges** : Messages → Synchronisation → *Échange par fichier* (replié, secours) → Sauvegarde → Zone sensible.
- **Téléphone** : l'en-tête est allégé (le paragraphe d'introduction est masqué).
- **Stockage** : le menu ☰ indique le pourcentage de stockage utilisé et alerte à partir de 80 %.
- Voir `ARCHITECTURE.md` (carte du projet) et `npm test` (55 contrôles automatiques).

## 🎁 Zone d'essai gratuit
L'onglet **🎁 Essai gratuit** de l'écran d'accès reste **visible tant que le programme d'essai est ouvert** (jusqu'au 31/12/2027, réglage `TRIAL` de `config.js`). Un seul essai par appareil : si l'essai a déjà été utilisé, l'onglet l'indique (dates, bouton « Reprendre mon essai » s'il est encore valable, ou « Obtenir l'accès »). L'essai peut démarrer même sur un appareil qui a déjà un compte (IEPP, Agent) : ce compte est mis de côté avec ses données, rien n'est effacé. Après la date de fin, l'onglet disparaît automatiquement.

## ✨ Fonctions personnalisables (chaque service)
Onglet **Travail** : on peut **➕ Nouvelle fonction**, puis dans chaque fonction **➕ Nouveau fichier** (avec un modèle de colonnes ou des colonnes de son choix), **✏️ Renommer** et **🗑 Supprimer** les fonctions et fichiers créés, ou **🙈 Masquer** une fonction du référentiel (ses documents passent dans « Autres documents », rien n'est perdu ; « Fonctions masquées » permet de la restaurer). Les fichiers créés sont marqués « Le vôtre ». Les fonctions sont sauvegardées avec le compte et retrouvées après réinstallation (synchronisation).

## ⚙️ Services de l'IEPP (créer, modifier, masquer, supprimer)
Pour l'IEPP : **⚙️ Gérer les services** (onglet Travail ou menu ☰ > Outils). **Nouveau service** (nom, nom court, icône, couleur), **✏️ modifier** (aussi les services du référentiel : nom, icône, couleur), **🙈 masquer** un service du référentiel (réversible, données conservées) ou **🗑 supprimer** un service créé (avec ses fonctions et fichiers, après confirmation).
Limite : un service créé par l'IEPP est **réservé à l'IEPP** (il n'a pas de code d'agent). Pour donner un code à un nouveau service d'agent, ajoutez-le à `www/catalogue.js` puis demandez à l'administrateur de générer ses codes. Les agents voient toujours le référentiel d'origine.

## 👁 L'IEPP consulte, il ne modifie pas le travail des services
- **Consultation seule** : l'IEPP ne peut ni cocher les documents ni modifier les fichiers des services (Examens, Scolarité, Finances…). Il les lit, les imprime et les exporte (PDF, Word, CSV) depuis **Travail > 👁 Reçus**. Il modifie seulement **son propre service** (la Direction) et les **services qu'il crée**.
- **✅ Marquer comme terminé** : dans chaque fichier de travail, l'agent indique « terminé » (ou « Rouvrir »). Le statut est synchronisé.
- **Vue Reçus** : pour chaque service, chaque **fonction** affiche « ✅ Terminé », « ⏳ À terminer » (n/m fichiers) ou « ⚠ Rien reçu », avec ses fichiers.
- **📣 Relancer le service ou la fonction** : message prérempli (fonction, fichiers restant à terminer), envoyé **dans l'application** (zone « Messages de l'IEPP » du service), par **WhatsApp** ou par **e-mail**. Les numéros et adresses du chargé du service ou de la fonction sont mémorisés. La dernière relance est affichée.

## 📎 Tous les travaux synchronisés, fichiers insérés compris
- Les **fichiers de travail**, les **documents cochés**, le statut « terminé » **et les fichiers insérés** (PDF, Word, Excel, images…) sont envoyés automatiquement à l'IEPP, chiffrés avec le mot de passe de circonscription. L'IEPP les consulte dans **Travail > 👁 Reçus** (bouton « ⬇ Télécharger » dans chaque fichier de travail, ou dans « Fichiers insérés par le service »).
- **Limites** : 5 Mo par fichier (au-delà : indiqué « trop lourd », non synchronisé), 100 fichiers par compte. Les photos des cartes scolaires et les signatures ne sont pas envoyées.
- **Rapidité** : envoi 20 secondes après une modification, à l'ouverture, toutes les 3 minutes, au retour d'internet et quand l'application passe en arrière-plan. L'IEPP peut actualiser (🔄) ; l'écran Travail de chaque agent indique « ✅ synchronisé avec l'IEPP », « ⏳ en attente » ou « ⚠ non configurée ».
- **Réinstallation** : les fichiers insérés sont retrouvés sur le serveur.
- **Serveur Firebase** : les fichiers sont stockés dans **Cloud Storage** (forfait Blaze, déjà requis).

## 🎨 Couleurs et apparence (pour tous les utilisateurs)
Menu ☰ > Outils > **Couleurs et apparence**. Chaque utilisateur personnalise l'aspect **de son compte** (avec sa sauvegarde), sans internet :
- **Éléments** : fond de la page, texte principal, titres, texte discret, en-tête (début et fin du dégradé, texte), fond des cartes, bordures, boutons et accents, texte des boutons.
- **Outil de couleurs** (dans l'esprit de ColorHexa) : saisie libre (`#ff0033`, `rgb 244 55 66`, `hsl(279,13%,20%)`, « rouge foncé »), sélecteur et curseurs, conversions (hexadécimal, RVB, CMJN, TSL, TSV, binaire), **palettes** (complémentaire, analogue, triadique, tétradique, complémentaire partagé, monochrome, nuances, teintes) et **mélange / dégradé** de deux couleurs.
- **Aperçu en direct**, **7 thèmes prêts** (PRISME, Côte d'Ivoire, Océan, Forêt, Violet, Sombre, Contraste élevé) et **contrôle de lisibilité** (contraste WCAG) : un thème rendant un texte illisible ne peut pas être enregistré ; « Corriger automatiquement » propose une couleur lisible.
- **Partager** : « Copier mon thème » donne un code `THM1.…` à coller sur un autre appareil ou chez un collègue.
- **Secours** : « Couleurs d'origine » dans l'outil, ou ajouter `#reset-couleurs` à l'adresse de l'application.
- Les couleurs des services de l'IEPP se règlent dans ⚙️ Gérer les services. Les bandeaux d'alerte (rouge, vert, orange) gardent leurs couleurs.
