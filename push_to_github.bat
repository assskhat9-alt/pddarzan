@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ====================================================
echo   PDD ARZAN - GITHUB ЖӘНЕ RENDER ЖАҢАРТУ СКРИПТІ
echo ====================================================
echo.
echo GitHub-қа жүктелуде (origin main)...
git push origin main
echo.
echo Сәтті жүктелді! Render.com (pddarzan.onrender.com) 1-2 минут ішінде автоматты түрде жаңарады.
pause
