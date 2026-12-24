#!/usr/bin/env bash
# Installation du serveur dédié sur un VPS Ubuntu/Debian.
# Usage : sudo bash deploy/install-vps.sh votre-domaine.com
set -euo pipefail
[ "$(id -u)" -eq 0 ] || { echo "Lancez ce script avec sudo."; exit 1; }
DOMAIN="${1:-}"
[ -n "$DOMAIN" ] || { echo "Usage : sudo bash deploy/install-vps.sh votre-domaine.com"; exit 1; }
APP_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$APP_DIR"

echo "==> 1/5 Docker"
command -v docker >/dev/null 2>&1 || curl -fsSL https://get.docker.com | sh

echo "==> 2/5 Configuration (.env)"
if [ ! -f .env ]; then
  PASS="$(head -c 48 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' | head -c 20)"
  printf 'DOMAIN=%s\nADMIN_PASSWORD=%s\n' "$DOMAIN" "$PASS" > .env
  chmod 600 .env
  echo "    Mot de passe administrateur généré : $PASS"
  echo "    (noté dans $APP_DIR/.env — conservez-le)"
else
  sed -i "s/^DOMAIN=.*/DOMAIN=$DOMAIN/" .env
  echo "    .env existant conservé (domaine mis à jour)"
fi

echo "==> 3/5 Dossier de données"
mkdir -p data && chown -R 1000:1000 data

echo "==> 4/5 Pare-feu"
if command -v ufw >/dev/null 2>&1; then
  ufw allow 22/tcp >/dev/null; ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null; ufw --force enable >/dev/null
fi

echo "==> 5/5 Démarrage"
docker compose up -d --build

chmod +x deploy/backup.sh deploy/restore.sh
cat > /etc/cron.d/iepp-backup <<CRON
30 2 * * * root DATA_DIR=$APP_DIR/data BACKUP_DIR=/var/backups/iepp $APP_DIR/deploy/backup.sh >> /var/log/iepp-backup.log 2>&1
CRON

echo
echo "Terminé. Ouvrez : https://$DOMAIN   (administration : https://$DOMAIN/admin)"
echo "Le certificat HTTPS est obtenu automatiquement ; il faut que le DNS de $DOMAIN pointe vers ce serveur."
echo "Sauvegarde automatique chaque nuit à 02h30 dans /var/backups/iepp"
