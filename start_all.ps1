$env:PYTHONIOENCODING = "utf-8"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

# AgriHub Kisan Platform - Multi-Tier Terminal Stream
Write-Host "=========================================================================" -ForegroundColor Green
Write-Host "              🌾 AGRIHUB FULL-STACK TERMINAL STREAM 🌾" -ForegroundColor Yellow
Write-Host " [FRONTEND]   -> React + Vite (http://localhost:5173)" -ForegroundColor Cyan
Write-Host " [BACKEND]    -> Node/Express Core API (http://localhost:5000)" -ForegroundColor Green
Write-Host " [ML_SERVICE] -> Python ML Service (http://localhost:5001)" -ForegroundColor Magenta
Write-Host "=========================================================================" -ForegroundColor Green
Write-Host ""

npx -y concurrently -k -c "cyan.bold,green.bold,magenta.bold" -n "FRONTEND,BACKEND,ML_SERVICE" "npm run dev --prefix client" "npm run dev --prefix server" "python -X utf8 ml_service/app.py"
