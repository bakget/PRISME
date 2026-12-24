#!/usr/bin/env bash
# Applique le numéro de version (et l'adresse des annonces) dans www/config.js. Échoue si la version est absente ou invalide.
set -euo pipefail
: "${VERSION:?Numéro de version manquant : le build est arrêté.}"
[[ "$VERSION" =~ ^V[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "::error::Version invalide « $VERSION » (format attendu : V2.0.1)."; exit 1; }
sed -i -E "s/APP_VERSION: \"[^\"]*\"/APP_VERSION: \"$VERSION\"/" www/config.js
grep -q "APP_VERSION: \"$VERSION\"" www/config.js || { echo "::error::La version n'a pas pu être appliquée dans www/config.js."; exit 1; }
if [ -n "${SYNC_URL:-}" ]; then
  [[ "$SYNC_URL" =~ ^https:// ]] || { echo "::error::SYNC_URL doit commencer par https://"; exit 1; }
  sed -i -E "s#SYNC_URL: \"[^\"]*\"#SYNC_URL: \"${SYNC_URL//&/\\&}\"#" www/config.js
fi
if [ -n "${ANNOUNCE_URL:-}" ]; then
  [[ "$ANNOUNCE_URL" =~ ^https:// ]] || { echo "::error::ANNOUNCE_URL doit commencer par https://"; exit 1; }
  ESC="${ANNOUNCE_URL//&/\\&}"
  sed -i -E "s#ANNOUNCE_URL: \"[^\"]*\"#ANNOUNCE_URL: \"$ESC\"#" www/config.js
  grep -qF "ANNOUNCE_URL: \"$ANNOUNCE_URL\"" www/config.js || { echo "::error::ANNOUNCE_URL non appliquée."; exit 1; }
fi
echo "Version $VERSION appliquée."
