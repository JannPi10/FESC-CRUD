# FESC · Tablero Kanban (Frontend Angular + Backend .NET 8 + Docker)

Aplicación completa de gestión de tareas con autenticación JWT, tablero Kanban con drag & drop, exportación a PDF/Excel y despliegue dockerizado. Todo el proyecto está documentado en español y listo para usarse en local o producción.

---

## Tabla de contenidos
- [Arquitectura general](#arquitectura-general)
- [Frontend (Angular 17)](#frontend-angular-17)
- [Backend (.NET 8 API)](#backend-net-8-api)
- [Autenticación y seguridad](#autenticación-y-seguridad)
- [Requisitos previos](#requisitos-previos)
- [Puesta en marcha](#puesta-en-marcha)
- [Comandos útiles](#comandos-útiles)
- [Estructura de carpetas](#estructura-de-carpetas)
- [API REST](#api-rest)
- [Base de datos](#base-de-datos)
- [Despliegue](#despliegue)
- [Resolución de problemas](#resolución-de-problemas)
- [Documentación adicional](#documentación-adicional)

---

## Arquitectura general
- **Frontend**: Angular 17 + TailwindCSS. Maneja UI, autenticación, drag & drop (Angular CDK), exportación PDF/Excel y consumo de API.
- **Backend**: ASP.NET Core 8 con Entity Framework Core y SQL Server. Expone endpoints REST, gestiona JWT y el acceso a datos.
- **BD**: SQL Server (local o contenedor). Migraciones iniciales en `Backend/Migrations`.
- **Infra**: Docker Compose levanta `sqlserver`, `backend` (API) y `frontend` (Nginx sirviendo build Angular). Proxy Angular (`proxy.conf.json`) redirige `/api` a `http://localhost:5000`.

---

## Frontend (Angular 17)
- **Rutas** (`src/app/app.routes.ts`): `login` público, `dashboard` protegido con `authGuard`, fallback a `login`.
- **Componentes principales**:
  - `LoginComponent` (`src/app/pages/login`): formulario reactivo con modos login/registro, validaciones, alterna campos, muestra errores y redirige tras autenticarse.
  - `DashboardComponent` (`src/app/pages/dashboard`): tablero Kanban con columnas `todo | in-progress | done`, drag & drop, contador de tarjetas, modal de detalles, creación de tareas, eliminación, exportación PDF/Excel y cierre de sesión.
- **Servicios** (`src/app/services`):
  - `AuthService`: login/register, guarda sesión con `TokenService`, expone observables de usuario y autenticación.
  - `TokenService`: persiste JWT y usuario en `localStorage`.
  - `TaskService`: CRUD de tareas y actualización de estado con BehaviorSubject para sincronizar la UI.
  - `ExportService`: genera PDF (jsPDF + autotable) y Excel (xlsx) con los datos del tablero.
- **Seguridad en frontend**:
  - `authGuard` (`src/app/guards`): bloquea rutas sin token.
  - `authInterceptor` (`src/app/interceptors`): inyecta header `Authorization: Bearer <token>`.
- **Config**: `src/environments/environment.ts` usa `apiUrl: '/api'` (sirve con proxy en dev y con Nginx en producción).

---

## Backend (.NET 8 API)
- **Configuración**: `Backend/Program.cs` registra Swagger, CORS abierto para Angular, autenticación JWT, EF Core con SQL Server (reintentos) y crea/migra BD al iniciar.
- **Capas**:
  - **Controllers**: `AuthController` (login/register), `TasksController` (CRUD protegido con `[Authorize]` y scoping por usuario).
  - **Services**: `AuthService` (hash SHA256, generación/verificación de JWT, registro y login) y `TaskService` (CRUD, cambio de estado, ownership por `userId`).
  - **DTOs**: peticiones y respuestas tipadas en `Backend/DTOs` (LoginRequest, RegisterRequest, TaskDto, Create/UpdateTaskRequest).
  - **Modelos**: `User` y `TaskItem` en `Backend/Models` con propiedades de auditoría y relaciones 1:N.
  - **Data**: `ApplicationDbContext` configura claves, índice único por email y cascada de borrado.
- **appsettings** (`Backend/appsettings.json`):
  - `ConnectionStrings:DefaultConnection`: `Server=localhost;Database=FescDb;Trusted_Connection=true;TrustServerCertificate=true;`
  - `JwtSettings:SecretKey` y `ExpiryMinutes` (sobrescribibles por env vars en Docker).
- **Docker backend**: `Backend/Dockerfile` build + publish + runtime (puerto 5000). Variables en `docker-compose.yml` conectan a SQL Server del stack.

---

## Autenticación y seguridad
1. Usuario se registra o inicia sesión en `/login`.
2. El backend genera JWT (claims `id`, `email`, `name`, vencimiento configurable).
3. Frontend guarda token y usuario en `localStorage`.
4. Interceptor agrega `Authorization` a cada petición; guard protege `dashboard`.
5. Backend valida JWT; `TasksController` filtra por `userId` del token.

---

## Requisitos previos
- **Docker + Docker Compose** (recomendado).
- O bien instalación local:
  - Node.js 20+ y npm 10+.
  - .NET SDK 8.0+.
  - SQL Server 2019/2022 (o contenedor).
  - Angular CLI si deseas comandos directos: `npm install -g @angular/cli`.

---

## Puesta en marcha
### Opción 1: Docker (todo en un paso)
```bash
docker-compose up --build
```
- Frontend: http://localhost:4200
- Backend: http://localhost:5000
- Swagger: http://localhost:5000/swagger

### Opción 2: Scripts rápidos
- Linux/Mac: `./start.sh`
- Windows: `start.bat`

### Opción 3: Ejecución local (sin Docker)
1) **Backend**
```bash
cd Backend
dotnet restore
dotnet ef database update   # requiere dotnet-ef global
dotnet run                  # expone http://localhost:5000
```
Variables clave: `ConnectionStrings__DefaultConnection`, `JwtSettings__SecretKey`, `JwtSettings__ExpiryMinutes`.

2) **Frontend**
```bash
npm install
npm start    # usa proxy.conf.json -> redirige /api a http://localhost:5000
```
Abrir http://localhost:4200

---

## Comandos útiles
- **Frontend**
  - `npm start` · servidor dev con proxy.
  - `npm run build` · build producción (salida en `dist/fesc/browser`).
  - `npm test` · unit tests con Karma/Jasmine.
  - `ng generate component|service ...` · scaffolding (requiere Angular CLI global).
- **Backend**
  - `dotnet build` · compilar.
  - `dotnet run` · lanzar API.
  - `dotnet ef migrations add <Nombre>` · nueva migración.
  - `dotnet ef database update` · aplicar migraciones.
- **Docker**
  - `docker-compose up -d` / `docker-compose down`
  - `docker-compose logs -f backend|frontend|sqlserver`
  - `docker-compose exec backend dotnet ef database update`

---

## Estructura de carpetas
```
FESC/
├── src/app/                # Frontend Angular
│   ├── pages/              # Login, Dashboard (Kanban)
│   ├── services/           # Auth, Token, Task, Export
│   ├── guards/             # authGuard
│   ├── interceptors/       # authInterceptor
│   └── app.routes.ts       # Definición de rutas
├── Backend/                # API .NET 8
│   ├── Controllers/        # AuthController, TasksController
│   ├── Services/           # AuthService, TaskService
│   ├── DTOs/, Models/, Data/
│   ├── Migrations/         # Esquema inicial Users/Tasks
│   └── Program.cs          # Pipeline, CORS, JWT, EF Core
├── docker-compose.yml      # Orquestación frontend/backend/sqlserver
├── Dockerfile              # Build y serve Angular con Nginx
├── Backend/Dockerfile      # Imagen API
├── proxy.conf.json         # Proxy dev Angular -> API
└── README_ES.md, INSTRUCCIONES.md, DESPLIEGUE.md, etc.
```

---

## API REST
- **Auth**
  - `POST /api/auth/login` `{ email, password }`
  - `POST /api/auth/register` `{ email, password, name }`
- **Tareas** (requiere `Authorization: Bearer <token>`)
  - `GET /api/tasks` · listado del usuario autenticado.
  - `GET /api/tasks/{id}` · detalle.
  - `POST /api/tasks` · crea (`title, description, priority, dueDate, assignee`).
  - `PUT /api/tasks/{id}` · actualiza campos o estado.
  - `DELETE /api/tasks/{id}` · elimina.

Ejemplo de login:
```http
POST /api/auth/login
Content-Type: application/json

{ "email": "usuario@fesc.com", "password": "password123" }
```
Respuesta:
```json
{ "token": "<jwt>", "user": { "id": "...", "email": "...", "name": "..." } }
```

---

## Base de datos
- **Users**: `Id (PK)`, `Email (único)`, `Name`, `PasswordHash (SHA256)`, `CreatedAt`, `UpdatedAt`.
- **Tasks**: `Id (PK)`, `Title`, `Description`, `Status (todo|in-progress|done)`, `Priority (low|medium|high)`, `DueDate`, `Assignee`, `UserId (FK)`, `CreatedAt`, `UpdatedAt`.
- Migración inicial: `Backend/Migrations/20250118000000_InitialCreate.cs`.
- En Docker, los datos persisten en el volumen `sqlserver_data`.

---

## Despliegue
- **Docker Compose (prod recomendado)**: `docker-compose up --build -d` (frontend servido por Nginx en `:4200`, backend en `:5000`).
- **Variables en producción**: sobreescribe en `docker-compose.yml` o variables de entorno (`ConnectionStrings__DefaultConnection`, `JwtSettings__SecretKey`, `JwtSettings__ExpiryMinutes`).
- **Build manual Angular**: `npm run build` y servir la carpeta `dist/fesc/browser` con Nginx/Apache.
- Consulta `DESPLIEGUE.md` si necesitas pasos detallados por plataforma (Azure, AWS, DigitalOcean, etc.).

---

## Resolución de problemas
- **Frontend no conecta**: verifica backend en `http://localhost:5000/swagger`; revisa `proxy.conf.json` y la consola del navegador para CORS.
- **Errores de BD**: confirma SQL Server activo y credenciales; ejecuta `dotnet ef database update`; revisa logs `docker-compose logs sqlserver`.
- **Puertos ocupados**: ajusta `4200`, `5000` o `1433` en `docker-compose.yml` o libera puertos (`lsof -ti:4200 | xargs kill`).

---

## Documentación adicional
- `README_ES.md` · versión previa resumida.
- `INSTRUCCIONES.md` · guía de uso rápida.
- `DESPLIEGUE.md` · guía de despliegue.
- `RESUMEN_PROYECTO.md` y `RESUMEN_EJECUTIVO.md` · visión general.
- `ESTRUCTURA.txt` · estructura simplificada.
- `VERIFICACION.md` · checklist de revisión.

**Cualquier duda**: 
- `est_jp_ortiz@fesc.edu.co.`
- `est_dm_rangel@fesc.edu.co`
- `est_an_vega@fesc.edu.co`
