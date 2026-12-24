# 🖥️ Mettre en ligne votre serveur dédié

Votre serveur = le programme `server/server.js` (déjà prêt) qui gère les codes, les paiements validés par vous, le travail des services, l'archive et l'espace administrateur. Il doit tourner **en permanence** sur une machine connectée à internet, avec une adresse **https**.

> Sans https, l'installation comme application (PC / Android) et l'APK ne fonctionnent pas. Les deux options ci-dessous donnent https automatiquement.

---
## Option A — Serveur dédié sur un VPS (recommandé) : 1 commande

**Il vous faut**
- Un **VPS** Linux Ubuntu 22.04 ou 24.04 (1 Go de mémoire suffit). Exemples de fournisseurs : Hetzner, OVHcloud, Contabo, DigitalOcean, Scaleway (choisissez un datacenter en Europe). Comptez quelques euros par mois (vérifiez les tarifs actuels chez le fournisseur).
- Un **nom de domaine** (ex. `iepp-ci.com`) ou un sous-domaine gratuit (ex. via duckdns.org).

**Étapes**
1. Louez le VPS et notez son **adresse IP**.
2. Chez votre registrar de domaine, créez un enregistrement **A** : `iepp.mondomaine.com` → adresse IP du VPS. (Attendez quelques minutes que cela se propage.)
3. Depuis votre PC, connectez-vous : `ssh root@ADRESSE_IP`
4. Envoyez le dossier du projet sur le VPS. Depuis votre PC (dans le dossier qui contient `iepp-cote-divoire.zip`) :
   `scp iepp-cote-divoire.zip root@ADRESSE_IP:/opt/`
   puis sur le VPS : `cd /opt && apt-get install -y unzip && unzip iepp-cote-divoire.zip && cd iepp-cote-divoire`
5. Lancez l'installation (remplacez par votre domaine) :
   `sudo bash deploy/install-vps.sh iepp.mondomaine.com`
   Le script installe Docker, crée un **mot de passe administrateur** (affiché à l'écran : notez-le), configure le pare-feu, démarre le serveur avec **HTTPS automatique** et programme une **sauvegarde chaque nuit**.
6. Vérifiez : ouvrez `https://iepp.mondomaine.com/api/health` (doit afficher `"ok":true`), puis `https://iepp.mondomaine.com/admin`.
7. Pour l'APK : sur GitHub, variable `SERVER_URL` = `https://iepp.mondomaine.com`, puis relancez « Build & Package IEPP Côte d'Ivoire ».

## Option B — Render.com (sans administration système)
1. Envoyez le projet sur GitHub. Sur render.com : **New > Blueprint** et choisissez le dépôt (fichier `render.yaml` fourni).
2. Saisissez la variable **ADMIN_PASSWORD** (mot de passe long et unique).
3. Prenez un plan **payant avec disque** (le plan gratuit efface les données à chaque redémarrage). Render fournit l'adresse https ; vous pouvez y ajouter votre domaine.
4. Faites vous-même une copie régulière des données (Render : snapshots du disque, ou téléchargement périodique).

## Option C — Test sur votre PC
Avec Node.js 18+ : `ADMIN_PASSWORD=monmotdepasse node server/server.js` puis http://localhost:3000 et http://localhost:3000/admin.

---
## Maintenance (Option A)
| Action | Commande (dans `/opt/iepp-cote-divoire`) |
|---|---|
| Voir les journaux | `docker compose logs -f app` |
| État du serveur | `docker compose ps` |
| Mettre à jour l'application | remplacer les fichiers, puis `docker compose up -d --build` |
| Changer le mot de passe admin | modifier `ADMIN_PASSWORD` dans `.env`, puis `docker compose up -d` |
| Sauvegarde immédiate | `DATA_DIR=./data bash deploy/backup.sh` |
| Restaurer | `DATA_DIR=./data bash deploy/restore.sh /var/backups/iepp/iepp-AAAA-MM-JJ-HHMM.tar.gz` puis `docker compose restart app` |

**Sauvegardes** : chaque nuit à 02h30, 30 jours conservés dans `/var/backups/iepp` (base, fichiers d'archive, captures de paiement). Le serveur garde aussi une copie quotidienne de la base dans `data/backups`. ⚠ Ces copies sont **sur le même serveur** : copiez-les régulièrement ailleurs (votre PC, Google Drive…), par exemple `scp root@ADRESSE_IP:/var/backups/iepp/*.tar.gz .`. Activez aussi les sauvegardes automatiques de disque proposées par votre hébergeur.

**Surveillance** : ajoutez `https://iepp.mondomaine.com/api/health` dans un service gratuit de surveillance (ex. UptimeRobot) pour être alerté si le serveur tombe.

## Sécurité
- Mot de passe administrateur long et unique ; ne partagez jamais le fichier `.env`.
- Le serveur limite les essais de connexion (par adresse IP réelle du visiteur, même derrière le proxy).
- Les captures de paiement ne sont visibles que de l'administrateur connecté.

## Limites à connaître
- Serveur **unique** et base de données en fichier : adapté à quelques centaines de circonscriptions. Au-delà, il faudra passer à une vraie base de données et à plusieurs serveurs.
- La validation des paiements reste manuelle (vous comparez la capture avec votre relevé Wave / Orange / MTN).
