# FESC - Tablero Kanban

Proyecto completo y funcional con Frontend Angular, Backend .NET y Dockerización.

## 🎨 Características

- ✅ **Login y Registro** - Autenticación con JWT
- ✅ **Módulo de Autenticación y Autorización** - Protección de rutas
- ✅ **Tablero Kanban** - CRUD completo con Drag & Drop
- ✅ **Exportar a PDF** - Descarga de tareas en PDF
- ✅ **Exportar a Excel** - Descarga de tareas en Excel
- ✅ **Diseño Responsivo** - Colores FESC (Rojo, Blanco, Negro)
- ✅ **Dockerización** - Contenedores para Frontend, Backend y BD

## 🛠️ Tecnologías

### Frontend
- Angular 20.3.0
- TailwindCSS
- Angular CDK (Drag & Drop)
- jsPDF (Exportación PDF)
- XLSX (Exportación Excel)

### Backend
- .NET 8.0
- Entity Framework Core
- JWT Authentication
- SQL Server

## 📋 Requisitos Previos

- Node.js 20+
- .NET 8.0 SDK
- Docker y Docker Compose
- SQL Server (o usar Docker)

## 🚀 Instalación y Ejecución

### Opción 1: Con Docker (Recomendado)

```bash
# Desde la raíz del proyecto
docker-compose up --build

# Acceder a:
# Frontend: http://localhost:4200
# Backend: http://localhost:5000
# Swagger: http://localhost:5000/swagger
```

### Opción 2: Ejecución Local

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

El backend estará disponible en `http://localhost:5000`

#### Frontend

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm start

# Acceder a http://localhost:4200
```

## 👤 Credenciales de Prueba

Después de ejecutar, puedes registrarte con cualquier correo y contraseña.

**Ejemplo:**
- Email: `usuario@fesc.com`
- Contraseña: `password123`

## 📱 Uso de la Aplicación

### 1. Login/Registro
- Accede a `http://localhost:4200`
- Haz clic en "Regístrate" para crear una nueva cuenta
- O usa "Inicia sesión" si ya tienes cuenta

### 2. Tablero Kanban
- **Nueva Tarea**: Haz clic en "➕ Nueva Tarea"
- **Drag & Drop**: Arrastra tareas entre columnas (Por Hacer → En Progreso → Completado)
- **Ver Detalles**: Haz clic en una tarea para ver más información
- **Eliminar**: Abre los detalles y haz clic en "🗑️ Eliminar"

### 3. Exportar Datos
- **PDF**: Haz clic en "📄 Exportar PDF"
- **Excel**: Haz clic en "📊 Exportar Excel"

## 🗄️ Estructura de Base de Datos

### Tabla: Users
```
- Id (string, PK)
- Email (string, unique)
- Name (string)
- PasswordHash (string)
- CreatedAt (datetime)
- UpdatedAt (datetime)
```

### Tabla: Tasks
```
- Id (string, PK)
- Title (string)
- Description (string)
- Status (string: todo, in-progress, done)
- Priority (string: low, medium, high)
- DueDate (datetime)
- Assignee (string)
- UserId (string, FK)
- CreatedAt (datetime)
- UpdatedAt (datetime)
```

## 🔐 Autenticación

El sistema utiliza **JWT (JSON Web Tokens)** para autenticación:

1. El usuario inicia sesión o se registra
2. El backend genera un token JWT válido por 60 minutos
3. El token se almacena en localStorage
4. Cada solicitud incluye el token en el header `Authorization: Bearer <token>`
5. El backend valida el token antes de procesar la solicitud

## 📡 API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrarse

### Tareas
- `GET /api/tasks` - Obtener todas las tareas del usuario
- `GET /api/tasks/{id}` - Obtener una tarea específica
- `POST /api/tasks` - Crear nueva tarea
- `PUT /api/tasks/{id}` - Actualizar tarea
- `DELETE /api/tasks/{id}` - Eliminar tarea

## 🎨 Colores FESC

- **Rojo Principal**: #C41E3A
- **Negro**: #1a1a1a
- **Blanco**: #ffffff
- **Gris Claro**: #f5f5f5

## 📦 Despliegue en Servidor

### Con Docker

```bash
# Construir imágenes
docker-compose build

# Ejecutar en producción
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener
docker-compose down
```

### Variables de Entorno

Edita `docker-compose.yml` para cambiar:
- Puerto del frontend: `4200`
- Puerto del backend: `5000`
- Contraseña de SQL Server: `FescPassword123!`
- Clave JWT: `JwtSettings__SecretKey`

## 🐛 Solución de Problemas

### El frontend no se conecta al backend
- Verifica que el backend esté corriendo en `http://localhost:5000`
- Revisa la consola del navegador (F12) para errores CORS
- Asegúrate de que el CORS está habilitado en `Program.cs`

### Error de base de datos
- Verifica que SQL Server está corriendo
- Revisa la cadena de conexión en `appsettings.json`
- Ejecuta migraciones: `dotnet ef database update`

### Token expirado
- El token expira después de 60 minutos
- Inicia sesión nuevamente para obtener un nuevo token

## 📝 Notas Importantes

1. **Seguridad**: Cambia la clave JWT en producción
2. **Contraseñas**: Se almacenan hasheadas con SHA256
3. **CORS**: Configurado para permitir cualquier origen (cambiar en producción)
4. **Base de Datos**: Las migraciones se aplican automáticamente al iniciar

## 👨‍💻 Desarrollo

### Agregar nueva funcionalidad

1. **Backend**: Crea nuevos modelos, servicios y controladores
2. **Frontend**: Crea componentes y servicios
3. **Migraciones**: Ejecuta `dotnet ef migrations add NombreMigracion`
4. **Pruebas**: Usa Swagger para probar endpoints

## 📞 Soporte

Para problemas o preguntas, revisa:
- Logs de Docker: `docker-compose logs`
- Swagger API: `http://localhost:5000/swagger`
- Consola del navegador: F12

---

**Proyecto FESC - Educación Superior Comfanorte**
