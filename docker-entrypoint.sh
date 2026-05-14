#!/bin/sh

cd /app

# Run migrations
npx prisma migrate deploy --schema=./prisma/schema.prisma

# Seed on first run (creates admin user and default settings)
npx tsx prisma/seed.ts 2>/dev/null || true

# Start the app
exec node server.js
