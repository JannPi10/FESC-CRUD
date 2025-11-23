# 🚀 GUÍA DE DESPLIEGUE - PROYECTO FESC

## Despliegue en Servidor

### Opción 1: Despliegue con Docker (Recomendado)

#### Requisitos
- Docker instalado
- Docker Compose instalado
- Puerto 4200 disponible (Frontend)
- Puerto 5000 disponible (Backend)
- Puerto 1433 disponible (SQL Server)

#### Pasos

1. **Clonar o descargar el proyecto**
```bash
cd /ruta/del/proyecto
```

2. **Configurar variables de entorno**
```bash
cp .env.example .env
# Editar .env con valores de producción
```

3. **Construir imágenes Docker**
```bash
docker-compose build
```

4. **Iniciar servicios**
```bash
docker-compose up -d
```

5. **Verificar estado**
```bash
docker-compose ps
```

6. **Ver logs**
```bash
docker-compose logs -f
```

#### Acceso
- Frontend: `http://tu-servidor:4200`
- Backend: `http://tu-servidor:5000`
- Swagger: `http://tu-servidor:5000/swagger`

---

### Opción 2: Despliegue Manual en Linux/Ubuntu

#### Requisitos
- Node.js 20+
- .NET 8.0 SDK
- SQL Server
- Nginx (opcional, para proxy reverso)

#### Backend

1. **Instalar dependencias**
```bash
cd Backend
dotnet restore
```

2. **Configurar base de datos**
```bash
# Editar appsettings.json con conexión a SQL Server
dotnet ef database update
```

3. **Publicar**
```bash
dotnet publish -c Release -o ./publish
```

4. **Crear servicio systemd**
```bash
sudo nano /etc/systemd/system/fesc-api.service
```

Contenido:
```ini
[Unit]
Description=FESC API
After=network.target

[Service]
Type=notify
User=www-data
WorkingDirectory=/opt/fesc-api
ExecStart=/usr/bin/dotnet /opt/fesc-api/FescApi.dll
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

5. **Habilitar servicio**
```bash
sudo systemctl daemon-reload
sudo systemctl enable fesc-api
sudo systemctl start fesc-api
```

#### Frontend

1. **Instalar dependencias**
```bash
npm install
```

2. **Compilar para producción**
```bash
npm run build
```

3. **Servir con Nginx**
```bash
sudo nano /etc/nginx/sites-available/fesc
```

Contenido:
```nginx
server {
    listen 80;
    server_name tu-dominio.com;

    root /var/www/fesc;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

4. **Habilitar sitio**
```bash
sudo ln -s /etc/nginx/sites-available/fesc /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

### Opción 3: Despliegue en Azure

#### Crear App Service

1. **Crear grupo de recursos**
```bash
az group create --name fesc-rg --location eastus
```

2. **Crear App Service Plan**
```bash
az appservice plan create --name fesc-plan --resource-group fesc-rg --sku B1 --is-linux
```

3. **Crear App Service para Backend**
```bash
az webapp create --resource-group fesc-rg --plan fesc-plan --name fesc-api --runtime "DOTNET|8.0"
```

4. **Crear App Service para Frontend**
```bash
az webapp create --resource-group fesc-rg --plan fesc-plan --name fesc-app --runtime "NODE|20"
```

5. **Crear SQL Database**
```bash
az sql server create --resource-group fesc-rg --name fesc-server --admin-user sqladmin --admin-password YourPassword123!

az sql db create --resource-group fesc-rg --server fesc-server --name FescDb
```

#### Desplegar Backend

```bash
cd Backend
dotnet publish -c Release -o ./publish
cd publish
zip -r ../fesc-api.zip .
az webapp deployment source config-zip --resource-group fesc-rg --name fesc-api --src ../fesc-api.zip
```

#### Desplegar Frontend

```bash
npm run build
cd dist/fesc/browser
zip -r ../../fesc-app.zip .
az webapp deployment source config-zip --resource-group fesc-rg --name fesc-app --src ../../fesc-app.zip
```

---

### Opción 4: Despliegue en AWS

#### EC2

1. **Crear instancia EC2**
```bash
# Ubuntu 22.04 LTS
# Tipo: t3.medium
# Almacenamiento: 30GB
```

2. **Conectar y configurar**
```bash
ssh -i key.pem ubuntu@tu-instancia.compute.amazonaws.com

# Actualizar sistema
sudo apt update && sudo apt upgrade -y

# Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Instalar Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

3. **Desplegar proyecto**
```bash
git clone tu-repositorio.git
cd FESC
docker-compose up -d
```

#### RDS (Base de Datos)

1. **Crear instancia RDS SQL Server**
2. **Actualizar cadena de conexión en appsettings.json**
3. **Aplicar migraciones**

---

### Opción 5: Despliegue en DigitalOcean

#### App Platform

1. **Conectar repositorio GitHub**
2. **Crear aplicación**
3. **Configurar variables de entorno**
4. **Desplegar automáticamente**

#### Droplet

```bash
# Crear Droplet Ubuntu 22.04

# Conectar
ssh root@tu-ip

# Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Clonar proyecto
git clone tu-repositorio.git
cd FESC

# Desplegar
docker-compose up -d
```

---

## 🔒 Configuración de Seguridad para Producción

### 1. Variables de Entorno

Crear archivo `.env` con valores seguros:

```env
# JWT
JwtSettings__SecretKey=tu-clave-segura-muy-larga-y-aleatoria-aqui
JwtSettings__ExpiryMinutes=60

# Base de Datos
ConnectionStrings__DefaultConnection=Server=tu-servidor;Database=FescDb;User Id=sa;Password=TuContraseñaSegura123!;TrustServerCertificate=true;

# CORS
ALLOWED_ORIGINS=https://tu-dominio.com

# Base de Datos SQL Server
SA_PASSWORD=TuContraseñaSegura123!
```

### 2. HTTPS/SSL

#### Con Let's Encrypt (Nginx)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d tu-dominio.com
```

Actualizar Nginx:
```nginx
server {
    listen 443 ssl http2;
    server_name tu-dominio.com;

    ssl_certificate /etc/letsencrypt/live/tu-dominio.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tu-dominio.com/privkey.pem;

    # ... resto de configuración
}

# Redirigir HTTP a HTTPS
server {
    listen 80;
    server_name tu-dominio.com;
    return 301 https://$server_name$request_uri;
}
```

### 3. CORS Configurado

En `Program.cs`:
```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("Production", builder =>
    {
        builder.WithOrigins("https://tu-dominio.com")
               .AllowAnyMethod()
               .AllowAnyHeader();
    });
});

app.UseCors("Production");
```

### 4. Rate Limiting

```csharp
builder.Services.AddRateLimiter(options =>
{
    options.AddFixedWindowLimiter(policyName: "fixed", configure: options =>
    {
        options.PermitLimit = 100;
        options.Window = TimeSpan.FromMinutes(1);
    });
});

app.UseRateLimiter();
```

### 5. Firewall

```bash
# UFW (Ubuntu)
sudo ufw enable
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 5000/tcp  # Backend (solo si es necesario)
```

---

## 📊 Monitoreo

### Logs

```bash
# Ver logs en tiempo real
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Health Checks

Agregar a `docker-compose.yml`:

```yaml
services:
  backend:
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:5000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
```

### Métricas

Usar herramientas como:
- Prometheus
- Grafana
- ELK Stack
- Application Insights (Azure)

---

## 🔄 Actualizaciones

### Actualizar Código

```bash
git pull origin main
docker-compose build
docker-compose up -d
```

### Backup de Base de Datos

```bash
# SQL Server
docker-compose exec sqlserver sqlcmd -S localhost -U sa -P FescPassword123! -Q "BACKUP DATABASE FescDb TO DISK = '/var/opt/mssql/backup/FescDb.bak'"

# Copiar backup
docker cp fesc-sqlserver-1:/var/opt/mssql/backup/FescDb.bak ./backup/
```

---

## 🆘 Solución de Problemas

### Servicio no inicia

```bash
# Ver logs
docker-compose logs backend

# Reiniciar
docker-compose restart backend

# Reconstruir
docker-compose up -d --build
```

### Base de datos no conecta

```bash
# Verificar conexión
docker-compose exec backend dotnet ef database update

# Ver estado de SQL Server
docker-compose logs sqlserver
```

### Certificado SSL expirado

```bash
# Renovar
sudo certbot renew

# Forzar renovación
sudo certbot renew --force-renewal
```

---

## 📈 Performance

### Optimizaciones

1. **Frontend**
   - Habilitar gzip en Nginx
   - Minificación de assets
   - Caché de navegador

2. **Backend**
   - Connection pooling
   - Caché de datos
   - Compresión de respuestas

3. **Base de Datos**
   - Índices en columnas frecuentes
   - Backups regulares
   - Mantenimiento

---

## ✅ Checklist de Despliegue

- [ ] Variables de entorno configuradas
- [ ] HTTPS/SSL habilitado
- [ ] CORS configurado
- [ ] Firewall habilitado
- [ ] Backups configurados
- [ ] Monitoreo activo
- [ ] Logs centralizados
- [ ] Health checks funcionando
- [ ] Dominio apuntando correctamente
- [ ] Tests en producción completados

---

## 📞 Soporte

Para problemas de despliegue:
1. Revisar logs: `docker-compose logs`
2. Verificar puertos: `netstat -tuln`
3. Probar conectividad: `curl http://localhost:5000`
4. Revisar firewall: `sudo ufw status`

---

**Proyecto FESC - Educación Superior Comfanorte**
**Guía de Despliegue v1.0**
