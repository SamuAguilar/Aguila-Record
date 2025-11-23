# Águila Récords — Plataforma Full-Stack

Águila Récords es una aplicación web moderna diseñada para la gestión integral de una productora musical. Su núcleo es un **Cotizador de Servicios Dinámico** que permite a los artistas calcular presupuestos y generar solicitudes (leads) en tiempo real. Este proyecto demuestra competencias en desarrollo **Full-Stack**, **seguridad informática** y **experiencia de usuario (UX)**. 

## Características Principales

### Backend Robusto (Node.js / Express)
- API RESTful segura y escalable.
- **Autenticación JWT**.
- **Protección contra fuerza bruta** (bloqueo tras 5 intentos fallidos).
- **Verificación de correo** y recuperación de contraseña.
- **Gestión de roles** (Administrador / Usuario).
- Sistema de **cotización dinámica** en tiempo real.

### 🎨 Interfaz Moderna (React + Tailwind CSS)
- UI responsive.
- Cotizador interactivo.
- Flujo intuitivo (Registro, Login, Historial).

## 🛠️ Instalación

### 1. Clonar el repositorio
    git clone 
    cd aguila-records

### 2. Configuración del Backend
    cd backend
    npm install

### 3. Configuración de la Base de Datos

#### Configura tus variables de entorno
- Crea un archivo `.env` en la carpeta `/backend`.
- Usa el archivo `.env.example` como plantilla. Incluye las variables para conexión MySQL, `JWT_SECRET` y configuración SMTP. Estas variables son esenciales para el registro, login y recuperación de contraseña. (Nota: no pegué el contenido del `.env` en este README porque el repositorio es público).

#### Prepara la Base de Datos de Desarrollo
1. Abre tu herramienta de base de datos (MySQL Workbench).
2. Crea una base de datos con el nombre definido en `aguila_records_db` dentro del `.env`.
3. Ejecuta el archivo `backend/database/schema.sql` para crear las tablas necesarias: Usuarios, Servicios, Solicitudes, Proyectos.


### 4. Configuración del Frontend
    cd ../frontend
    npm install

## ▶️ Ejecución del Proyecto

### Iniciar Backend
    cd backend
    npm start

Servidor disponible en: http://localhost:4000

### Iniciar Frontend
    cd frontend
    npm run dev

Aplicación disponible en: http://localhost:5173

## 🔑 Guía de Uso y Pruebas

### 1. Acceso como Administrador
Usuario preconfigurado:
- Email: admin@admin.com
- Contraseña: admin123

Permite:
- Acceder al Dashboard (`/admin/dashboard`).
- Gestionar servicios (CRUD).
- Ver y administrar leads.
- Gestionar usuarios.

### 2. Flujo del Usuario (Cliente)
- Registro en `/registrate` (requiere confirmación por correo).
- Inicio de sesión en `/iniciar-sesion` (bloqueo temporal tras 5 intentos fallidos).
- Cotización de servicios en `/cotizador`.
- Historial disponible en “Mi Perfil”.

### 3. Uso como Invitado
Los visitantes no pueden usar el cotizador sin registrarse. Si pueden ver las pestañas de contacto, Sobre nosotros y por supuesto, Inicio.

## 🧪 Tecnologías Utilizadas

### Frontend
- React
- React Router DOM
- Tailwind CSS
- Axios
- Vite

### Backend
- Node.js
- Express
- MySQL (mysql2)
- JWT
- Bcrypt
- Nodemailer
- Multer

### Herramientas
- Postman (pruebas de API)

## Autor
**Desarrollado por Samuel Aguilar**  
Proyecto para la asignatura **Programación de Aplicaciones Web III**
