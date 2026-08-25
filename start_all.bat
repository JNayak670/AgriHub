@echo off
TITLE AgriHub Kisan Platform - Multi-Tier Terminal Stream
COLOR 0A
set PYTHONIOENCODING=utf-8
chcp 65001 >nul
echo =========================================================================
echo               🌾 AGRIHUB FULL-STACK TERMINAL STREAM 🌾
echo  [FRONTEND]   -> React + Vite (http://localhost:5173)
echo  [BACKEND]    -> Node/Express Core API (http://localhost:5000)
echo  [ML_SERVICE] -> Python ML Service (http://localhost:5001)
echo =========================================================================
echo.
npx -y concurrently -k -c "cyan.bold,green.bold,magenta.bold" -n "FRONTEND,BACKEND,ML_SERVICE" "npm run dev --prefix client" "npm run dev --prefix server" "python -X utf8 ml_service/app.py"
pause
