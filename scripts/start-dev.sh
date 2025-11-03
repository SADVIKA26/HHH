#!/usr/bin/env bash
# Starts the auth server in background and runs the Vite dev server in foreground
# Usage: ./scripts/start-dev.sh

export VITE_API_BASE=${VITE_API_BASE:-http://localhost:4000}

echo "Starting auth server (npm run server)..."
npm run server &
SERVER_PID=$!

sleep 0.5

echo "Starting Vite dev server (npm run dev)..."
npm run dev

# If vite exits, kill the server
kill ${SERVER_PID} 2>/dev/null || true
