# Etapa 1: Construcción
FROM node:20-alpine AS build
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Limpiar cache, borrar node_modules e instalar dependencias
RUN npm cache clean --force && \
    rm -rf node_modules && \
    npm install -g @angular/cli && \
    npm install

# Copiar el resto de la aplicación
COPY . .

# Construir la aplicación
RUN ng build --configuration production

# Etapa 2: Servir la aplicación
FROM nginx:alpine

# Copiar la configuración personalizada de nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar los archivos construidos (Angular genera una carpeta extra /browser)
COPY --from=build /app/dist/fesc/browser/browser/ /usr/share/nginx/html

# Exponer el puerto 80
EXPOSE 80

# Variable de entorno (opcional, para diagnósticos)
ENV API_URL=/api

# Iniciar nginx
CMD ["nginx", "-g", "daemon off;"]
