#!/usr/bin/env bash
# Sauvegarde complète : base, fichiers d'archive, preuves de paiement.
set -euo pipefail
DATA_DIR="${DATA_DIR:-./data}"
BACKUP_DIR="${BACKUP_DIR:-./backups}"
KEEP_DAYS="${KEEP_DAYS:-30}"
[ -d "$DATA_DIR" ] || { echo "Dossier de données introuvable : $DATA_DIR"; exit 1; }
mkdir -p "$BACKUP_DIR"
OUT="$BACKUP_DIR/iepp-$(date +%F-%H%M).tar.gz"
tar -czf "$OUT" -C "$DATA_DIR" --exclude=./backups .
find "$BACKUP_DIR" -name 'iepp-*.tar.gz' -mtime +"$KEEP_DAYS" -delete
echo "Sauvegarde créée : $OUT ($(du -h "$OUT" | cut -f1))"
