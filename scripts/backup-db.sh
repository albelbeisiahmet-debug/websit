#!/usr/bin/env bash
# Database backup script — uses pg_dump with the unpooled Neon connection.
# Usage: ./scripts/backup-db.sh
# Note: For Neon, automatic daily backups are included in all plans.
#       This script is for on-demand exports and local/CI use.

set -euo pipefail

# Load .env.local if present
if [ -f .env.local ]; then
  set -a
  # shellcheck disable=SC1091
  source .env.local
  set +a
fi

DB_URL="${DATABASE_URL_UNPOOLED:-${DATABASE_URL:-}}"

if [ -z "$DB_URL" ]; then
  echo "Error: DATABASE_URL_UNPOOLED (or DATABASE_URL) is not set." >&2
  exit 1
fi

TIMESTAMP=$(date -u +"%Y%m%d_%H%M%SZ")
BACKUP_DIR="${BACKUP_DIR:-./backups}"
BACKUP_FILE="${BACKUP_DIR}/backup_${TIMESTAMP}.sql.gz"

mkdir -p "$BACKUP_DIR"

echo "[backup] Starting database export..."
pg_dump "$DB_URL" --no-privileges --no-owner | gzip > "$BACKUP_FILE"
SIZE=$(du -sh "$BACKUP_FILE" | cut -f1)
echo "[backup] Saved: $BACKUP_FILE ($SIZE)"

# Rotate: keep only the 10 most recent backups
KEPT=$(find "$BACKUP_DIR" -name "backup_*.sql.gz" | sort | tail -n 10 | wc -l)
REMOVED=$(find "$BACKUP_DIR" -name "backup_*.sql.gz" | sort | head -n -10 | wc -l)
find "$BACKUP_DIR" -name "backup_*.sql.gz" | sort | head -n -10 | xargs -r rm
echo "[backup] Rotation: kept ${KEPT} backups, removed ${REMOVED} old files"

echo "[backup] Done."
