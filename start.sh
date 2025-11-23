#!/bin/bash

echo "🚀 Iniciando FESC - Tablero Kanban"
echo ""

# Verificar si Docker está disponible
if ! command -v docker &> /dev/null; then
    echo "❌ Docker no está instalado. Por favor instala Docker."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose no está instalado. Por favor instala Docker Compose."
    exit 1
fi

echo "✅ Docker está disponible"
echo ""

# Construir y ejecutar con Docker Compose
echo "📦 Construyendo imágenes Docker..."
docker-compose build

echo ""
echo "🐳 Iniciando contenedores..."
docker-compose up -d

echo ""
echo "⏳ Esperando a que los servicios se inicien..."
sleep 10

echo ""
echo "✅ ¡Servicios iniciados!"
echo ""
echo "📱 Frontend: http://localhost:4200"
echo "🔌 Backend: http://localhost:5000"
echo "📚 Swagger API: http://localhost:5000/swagger"
echo ""
echo "💡 Para ver logs: docker-compose logs -f"
echo "🛑 Para detener: docker-compose down"
