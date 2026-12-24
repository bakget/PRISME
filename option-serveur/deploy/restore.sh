#!/usr/bin/env bash
# Restauration d'une sauvegarde. Usage : bash deploy/restore.sh /chemin/iepp-AAAA-MM-JJ-HHMM.tar.gz
set -euo pipefail
[ $# -eq 1 ] && [ -f "$1" ] || { echo "Usage : bash deploy/restore.sh sauvegarde.tar.gz"; exit 1; }
DATA_DIR="${DATA_DIR:-./data}"
read -r -p "Remplacer TOUTES les données de $DATA_DIR par $1 ? (tapez oui) " R
[ "$R" = "oui" ] || { echo "Annulé."; exit 1; }
mkdir -p "$DATA_DIR"
SAFE="$(dirname "$DATA_DIR")/avant-restauration-$(date +%F-%H%M).tar.gz"
tar -czf "$SAFE" -C "$DATA_DIR" . 2>/dev/null && echo "Copie de l'état actuel : $SAFE" || true
find "$DATA_DIR" -mindepth 1 -maxdepth 1 -exec rm -rf {} +
tar -xzf "$1" -C "$DATA_DIR"
echo "Restauration terminée. Redémarrez le serveur : docker compose restart app"
