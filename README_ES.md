# 🎓 FESC - Tablero Kanban

**Proyecto completo y funcional de gestión de tareas con autenticación, Kanban interactivo y exportación de datos.**

![FESC](https://img.shields.io/badge/FESC-Educación%20Superior-red)
![Angular](https://img.shields.io/badge/Angular-20.3.0-red)
![.NET](https://img.shields.io/badge/.NET-8.0-blue)
![Docker](https://img.shields.io/badge/Docker-Compose-blue)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Uso](#uso)
- [Estructura](#estructura)
- [API](#api)
- [Despliegue](#despliegue)
- [Contribuir](#contribuir)

---

## ✨ Características

### 🔐 Autenticación
- ✅ Login y Registro de usuarios
- ✅ Autenticación con JWT
- ✅ Contraseñas hasheadas (SHA256)
- ✅ Sesión persistente

### 📊 Tablero Kanban
- ✅ CRUD completo de tareas
- ✅ Drag & Drop entre columnas
- ✅ Estados: Por Hacer, En Progreso, Completado
- ✅ Prioridades: Baja, Media, Alta
- ✅ Asignación de responsables
- ✅ Fechas de vencimiento

### 📤 Exportación
- ✅ Exportar a PDF con diseño profesional
- ✅ Exportar a Excel (.xlsx)
- ✅ Información completa de tareas

### 🎨 Diseño
- ✅ Colores corporativos FESC (Rojo, Blanco, Negro)
- ✅ Interfaz responsiva
- ✅ Diseño moderno con TailwindCSS
- ✅ Logo FESC integrado

### 🐳 Infraestructura
- ✅ Dockerización completa
- ✅ Docker Compose para orquestación
- ✅ SQL Server en contenedor
- ✅ Volúmenes persistentes

---

## 🛠️ Tecnologías

### Frontend
- **Angular** 20.3.0 - Framework principal
- **TypeScript** 5.9.2 - Lenguaje de programación
- **TailwindCSS** 3.4.1 - Framework de estilos
- **Angular CDK** 20.3.0 - Drag & Drop
- **jsPDF** 2.5.1 - Exportación PDF
- **XLSX** 0.18.5 - Exportación Excel
- **RxJS** 7.8.0 - Programación reactiva

### Backend
- **.NET** 8.0 - Framework principal
- **Entity Framework Core** 8.0.0 - ORM
- **JWT** - Autenticación
- **SQL Server** - Base de datos
- **Swagger** - Documentación API

### DevOps
- **Docker** - Contenedores
- **Docker Compose** - Orquestación
- **Nginx** - Servidor web (opcional)

---

## 📦 Requisitos

### Opción 1: Con Docker (Recomendado)
- Docker 20.10+
- Docker Compose 2.0+

### Opción 2: Local
- Node.js 20+
- .NET 8.0 SDK
- SQL Server 2019+
- npm 10+

---

## 🚀 Instalación

### Opción 1: Con Docker (Una línea)

```bash
docker-compose up --build
```

Luego accede a:
- **Frontend**: http://localhost:4200
- **Backend**: http://localhost:5000
- **Swagger**: http://localhost:5000/swagger

### Opción 2: Scripts de Inicio Rápido

**Linux/Mac:**
```bash
chmod +x start.sh
./start.sh
```

**Windows:**
```bash
start.bat
```

### Opción 3: Instalación Manual

#### Backend

```bash
cd Backend

# Restaurar dependencias
dotnet restore

# Aplicar migraciones
dotnet ef database update

# Ejecutar
dotnet run
```

Backend disponible en: `http://localhost:5000`

#### Frontend

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm start
```

Frontend disponible en: `http://localhost:4200`

---

## 📱 Uso

### 1. Registro e Inicio de Sesión

1. Accede a `http://localhost:4200`
2. Haz clic en "Regístrate" para crear una nueva cuenta
3. Completa el formulario con:
   - Nombre completo
   - Correo electrónico
   - Contraseña (mínimo 6 caracteres)
4. Haz clic en "Registrarse"

### 2. Crear Tareas

1. En el dashboard, haz clic en "➕ Nueva Tarea"
2. Completa los campos:
   - **Título**: Nombre de la tarea
   - **Descripción**: Detalles
   - **Prioridad**: Baja, Media, Alta
   - **Fecha de Vencimiento**: Selecciona una fecha
   - **Asignado a**: Nombre del responsable
3. Haz clic en "Crear Tarea"

### 3. Gestionar Tareas

- **Mover tarea**: Arrastra entre columnas
- **Ver detalles**: Haz clic en la tarea
- **Eliminar**: Abre detalles y haz clic en "🗑️ Eliminar"

### 4. Exportar Datos

- **PDF**: Haz clic en "📄 Exportar PDF"
- **Excel**: Haz clic en "📊 Exportar Excel"

### 5. Cerrar Sesión

Haz clic en "Cerrar Sesión" en la esquina superior derecha

---

## 📁 Estructura

```
FESC/
├── src/                    # Frontend Angular
│   ├── app/
│   │   ├── pages/         # Componentes de páginas
│   │   ├── services/      # Servicios
│   │   ├── guards/        # Guards de rutas
│   │   └── interceptors/  # Interceptores HTTP
│   └── environments/      # Configuración por ambiente
├── Backend/               # Backend .NET
│   ├── Controllers/       # Controladores API
│   ├── Services/          # Servicios de negocio
│   ├── Models/            # Modelos de datos
│   ├── DTOs/              # Data Transfer Objects
│   └── Data/              # Base de datos
├── docker-compose.yml     # Orquestación Docker
├── Dockerfile             # Imagen Frontend
├── INSTRUCCIONES.md       # Guía de uso
├── DESPLIEGUE.md          # Guía de despliegue
└── RESUMEN_PROYECTO.md    # Resumen del proyecto
```

---

## 🔌 API

### Autenticación

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "123",
    "email": "usuario@example.com",
    "name": "Juan Pérez"
  }
}
```

#### Registro
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "password123",
  "name": "Juan Pérez"
}
```

### Tareas

#### Obtener todas las tareas
```http
GET /api/tasks
Authorization: Bearer <token>
```

#### Crear tarea
```http
POST /api/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Mi tarea",
  "description": "Descripción",
  "priority": "high",
  "dueDate": "2025-12-31",
  "assignee": "Juan"
}
```

#### Actualizar tarea
```http
PUT /api/tasks/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "in-progress"
}
```

#### Eliminar tarea
```http
DELETE /api/tasks/{id}
Authorization: Bearer <token>
```

---

## 🐳 Docker

### Comandos Útiles

```bash
# Iniciar servicios
docker-compose up -d

# Ver estado
docker-compose ps

# Ver logs
docker-compose logs -f

# Ver logs de un servicio
docker-compose logs -f backend

# Detener servicios
docker-compose down

# Reconstruir imágenes
docker-compose build --no-cache

# Ejecutar comando en contenedor
docker-compose exec backend dotnet ef database update
```

### Puertos

- Frontend: `4200`
- Backend: `5000`
- SQL Server: `1433`

---

## 📊 Base de Datos

### Tablas

#### Users
```sql
CREATE TABLE Users (
    Id NVARCHAR(450) PRIMARY KEY,
    Email NVARCHAR(450) UNIQUE NOT NULL,
    Name NVARCHAR(MAX) NOT NULL,
    PasswordHash NVARCHAR(MAX) NOT NULL,
    CreatedAt DATETIME2 NOT NULL,
    UpdatedAt DATETIME2 NOT NULL
);
```

#### Tasks
```sql
CREATE TABLE Tasks (
    Id NVARCHAR(450) PRIMARY KEY,
    Title NVARCHAR(MAX) NOT NULL,
    Description NVARCHAR(MAX) NOT NULL,
    Status NVARCHAR(MAX) NOT NULL,
    Priority NVARCHAR(MAX) NOT NULL,
    DueDate DATETIME2 NOT NULL,
    Assignee NVARCHAR(MAX) NOT NULL,
    UserId NVARCHAR(450) NOT NULL,
    CreatedAt DATETIME2 NOT NULL,
    UpdatedAt DATETIME2 NOT NULL,
    FOREIGN KEY (UserId) REFERENCES Users(Id)
);
```

---

## 🚀 Despliegue

### Docker Compose (Recomendado)

```bash
docker-compose up -d
```

### Azure

```bash
az webapp create --resource-group mygroup --plan myplan --name myapp
```

### AWS

```bash
# Crear instancia EC2
# Instalar Docker
# Clonar repositorio
# docker-compose up -d
```

### DigitalOcean

```bash
# Crear Droplet
# Instalar Docker
# Desplegar con docker-compose
```

Ver `DESPLIEGUE.md` para instrucciones detalladas.

---

## 🔒 Seguridad

### Implementado
- ✅ Contraseñas hasheadas (SHA256)
- ✅ JWT con expiración
- ✅ CORS configurado
- ✅ Validaciones en servidor
- ✅ Protección de rutas

### Recomendaciones para Producción
- Cambiar clave JWT
- Usar HTTPS/SSL
- Configurar CORS específicamente
- Implementar rate limiting
- Agregar logging centralizado
- Hacer backups regulares

---

## 🧪 Pruebas

### Credenciales de Prueba

Después de ejecutar, puedes registrarte con:
- **Email**: `test@fesc.com`
- **Contraseña**: `password123`
- **Nombre**: `Usuario Test`

### Endpoints de Prueba

Accede a Swagger: `http://localhost:5000/swagger`

---

## 📝 Documentación

- `INSTRUCCIONES.md` - Guía de uso completa
- `RESUMEN_PROYECTO.md` - Resumen de características
- `DESPLIEGUE.md` - Guía de despliegue
- `VERIFICACION.md` - Lista de verificación
- `ESTRUCTURA.txt` - Estructura del proyecto

---

## 🐛 Solución de Problemas

### El frontend no conecta con el backend
```bash
# Verificar que el backend está corriendo
curl http://localhost:5000/swagger

# Revisar logs
docker-compose logs backend
```

### Error de base de datos
```bash
# Aplicar migraciones
docker-compose exec backend dotnet ef database update

# Ver logs de SQL Server
docker-compose logs sqlserver
```

### Puerto ya en uso
```bash
# Cambiar puerto en docker-compose.yml
# O liberar puerto: sudo lsof -ti:4200 | xargs kill -9
```

---

## 📈 Performance

### Optimizaciones Implementadas
- Compresión de respuestas
- Caché de cliente
- Lazy loading de módulos
- Minificación de assets
- Connection pooling en BD

---

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

---

## 👨‍💻 Autor

**FESC - Educación Superior Comfanorte**

---

## 📞 Soporte

Para soporte o preguntas:
1. Revisa la documentación en `INSTRUCCIONES.md`
2. Consulta `DESPLIEGUE.md` para problemas de despliegue
3. Abre un issue en el repositorio

---

## 🎉 Agradecimientos

- Angular Team
- .NET Team
- Docker
- TailwindCSS
- Comunidad open source

---

**Versión**: 1.0.0  
**Última actualización**: 2025-01-18  
**Estado**: ✅ Producción

---

**¡Gracias por usar FESC Tablero Kanban!** 🚀
