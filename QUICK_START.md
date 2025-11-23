# ⚡ QUICK START - FESC Tablero Kanban

## 🚀 Iniciar en 30 segundos

### Opción 1: Docker (Recomendado)

```bash
docker-compose up --build
```

**Listo!** Accede a:
- 🌐 Frontend: http://localhost:4200
- 🔌 Backend: http://localhost:5000
- 📚 Swagger: http://localhost:5000/swagger

---

### Opción 2: Scripts de Inicio

**Linux/Mac:**
```bash
chmod +x start.sh && ./start.sh
```

**Windows:**
```bash
start.bat
```

---

### Opción 3: Manual (5 minutos)

#### Terminal 1 - Backend
```bash
cd Backend
dotnet restore
dotnet ef database update
dotnet run
```

#### Terminal 2 - Frontend
```bash
npm install
npm start
```

---

## 📱 Primeros Pasos

### 1. Registrarse
1. Accede a http://localhost:4200
2. Haz clic en "Regístrate"
3. Completa el formulario
4. Haz clic en "Registrarse"

### 2. Crear Tarea
1. Haz clic en "➕ Nueva Tarea"
2. Completa los campos
3. Haz clic en "Crear Tarea"

### 3. Mover Tarea
1. Arrastra la tarea entre columnas
2. ¡Listo! Se actualiza automáticamente

### 4. Exportar
1. Haz clic en "📄 Exportar PDF" o "📊 Exportar Excel"
2. El archivo se descarga automáticamente

---

## 🎨 Características

✅ Login y Registro  
✅ Autenticación JWT  
✅ Tablero Kanban  
✅ Drag & Drop  
✅ CRUD de Tareas  
✅ Exportar PDF  
✅ Exportar Excel  
✅ Diseño Responsivo  
✅ Colores FESC  

---

## 🆘 Problemas Comunes

### "Puerto ya en uso"
```bash
# Cambiar puerto en docker-compose.yml
# O liberar puerto:
sudo lsof -ti:4200 | xargs kill -9
```

### "Base de datos no conecta"
```bash
# Aplicar migraciones
docker-compose exec backend dotnet ef database update
```

### "Frontend no conecta con backend"
```bash
# Verificar que backend está corriendo
curl http://localhost:5000/swagger
```

---

## 📚 Documentación

- 📖 `INSTRUCCIONES.md` - Guía completa
- 🚀 `DESPLIEGUE.md` - Desplegar en servidor
- ✅ `VERIFICACION.md` - Checklist
- 📊 `RESUMEN_EJECUTIVO.md` - Resumen

---

## 🔑 Credenciales de Prueba

Regístrate con cualquier correo:
- Email: `test@fesc.com`
- Contraseña: `password123`

---

## 🐳 Docker Compose

```bash
# Ver estado
docker-compose ps

# Ver logs
docker-compose logs -f

# Detener
docker-compose down

# Reconstruir
docker-compose build --no-cache
```

---

## 📊 Puertos

- Frontend: **4200**
- Backend: **5000**
- SQL Server: **1433**

---

## ✨ ¡Listo!

Tu aplicación FESC está funcionando. 🎉

**¿Necesitas ayuda?** Revisa `INSTRUCCIONES.md`

---

**FESC - Educación Superior Comfanorte**
