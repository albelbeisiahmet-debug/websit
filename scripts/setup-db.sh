#!/usr/bin/env bash
# First-time database setup script.
# Run after cloning and setting up .env.local:
#   chmod +x scripts/setup-db.sh
#   ./scripts/setup-db.sh

set -euo pipefail

if [ -f .env.local ]; then
  set -a
  # shellcheck disable=SC1091
  source .env.local
  set +a
fi

echo "[setup] Generating Prisma client..."
npx prisma generate

echo "[setup] Running database migrations..."
npx prisma migrate deploy

echo "[setup] Seeding database..."
npx tsx prisma/seed.ts

echo "[setup] Database setup complete."
