# Starts the auth server in a background process and then runs the Vite dev server
# Usage: Open PowerShell in project root and run: .\scripts\start-dev.ps1

# Ensure VITE_API_BASE is set for the frontend
$env:VITE_API_BASE = $env:VITE_API_BASE -or "http://localhost:4000"

Write-Host "Starting auth server (npm run server)..."
# Start auth server in a new window / process
Start-Process -NoNewWindow -FilePath "npm" -ArgumentList "run","server"

Start-Sleep -Milliseconds 500
Write-Host "Starting Vite dev server (npm run dev)..."
# Run vite in current console so logs are visible here
npm run dev
