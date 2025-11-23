@echo off
setlocal enabledelayedexpansion

echo 🚀 Iniciando FESC - Tablero Kanban
echo.

REM Verificar si Docker está disponible
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker no está instalado. Por favor instala Docker.
    pause
    exit /b 1
)

docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker Compose no está instalado. Por favor instala Docker Compose.
    pause
    exit /b 1
)

echo ✅ Docker está disponible
echo.

echo 📦 Construyendo imágenes Docker...
docker-compose build

echo.
echo 🐳 Iniciando contenedores...
docker-compose up -d

echo.
echo ⏳ Esperando a que los servicios se inicien...
timeout /t 10 /nobreak

echo.
echo ✅ ¡Servicios iniciados!
echo.
echo 📱 Frontend: http://localhost:4200
echo 🔌 Backend: http://localhost:5000
echo 📚 Swagger API: http://localhost:5000/swagger
echo.
echo 💡 Para ver logs: docker-compose logs -f
echo 🛑 Para detener: docker-compose down
echo.
pause
