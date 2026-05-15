#!/bin/sh

# Copy default database if first run
if [ ! -f /app/data/blog.db ]; then
  cp /app/default.db /app/data/blog.db
  echo "Database initialized."
fi

# Start the app
exec node server.js
