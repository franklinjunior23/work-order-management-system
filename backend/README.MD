# 🚀 Backend - Sistema de Órdenes de Servicio

API REST construida con **Express.js**, **TypeScript**, **Prisma ORM** y **PostgreSQL** para la gestión de órdenes de servicio técnico.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Scripts Disponibles](#scripts-disponibles)
- [Endpoints API](#endpoints-api)
- [Base de Datos](#base-de-datos)

## ✨ Características

- 🔧 **Gestión de Órdenes**: CRUD completo para órdenes de servicio
- 👥 **Gestión de Técnicos**: Asignación y administración de técnicos
- 📊 **Estados y Prioridades**: Sistema de seguimiento de estados y prioridades
- 🗃️ **Historial**: Registro completo de cambios en las órdenes
- 🔒 **Validación**: Validación robusta con Zod
- 📱 **API REST**: Endpoints bien estructurados y documentados

## 🛠️ Tecnologías

- **Runtime**: Node.js
- **Framework**: Express.js
- **Lenguaje**: TypeScript
- **Base de Datos**: PostgreSQL
- **ORM**: Prisma
- **Validación**: Zod
- **Middleware**: CORS, Morgan
- **Containerización**: Docker Compose

## 📋 Requisitos Previos

Necesitas tener instalado uno de los siguientes:

### Opción 1: Instalación Local
- [Node.js](https://nodejs.org/) (v18 o superior)
- [pnpm](https://pnpm.io/) (recomendado) o npm
- [PostgreSQL](https://www.postgresql.org/) (v12 o superior)

### Opción 2: Con Docker (Recomendado)
- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)
- [pnpm](https://pnpm.io/) o npm

## 🚀 Instalación

### 1. Clonar el repositorio
```bash
cd backend
```

### 2. Instalar dependencias
```bash
pnpm install
```

### 3. Configurar variables de entorno
Copia el archivo de ejemplo y configura las variables:

```bash
cp .env.example .env
```

### 4. Levantar la base de datos

#### Opción A: Con Docker (Recomendado)
```bash
docker-compose up -d
```

#### Opción B: PostgreSQL Local
Asegúrate de tener PostgreSQL corriendo localmente con los datos de conexión configurados en `.env`

### 5. Configurar Prisma y Base de Datos
```bash
# Generar cliente de Prisma y ejecutar migraciones
pnpm run prisma:dev

# Poblar la base de datos con datos iniciales
pnpm run prisma:seed
```

### 6. Iniciar el servidor
```bash
pnpm run dev
```

¡El servidor estará corriendo en `http://localhost:3000`! 🎉

## ⚙️ Configuración

### Archivo `.env`
Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
# Configuración del Servidor
PORT=3000
NODE_ENV=development

# Base de Datos PostgreSQL
DATABASE_URL="postgresql://admin:admin123@localhost:5432/mydb"

# Si usas Docker Compose, usa la configuración por defecto:
# DATABASE_URL="postgresql://admin:admin123@localhost:5432/mydb"

# Para PostgreSQL local, ajusta según tu configuración:
# DATABASE_URL="postgresql://tu_usuario:tu_password@localhost:5432/tu_database"
```

### Docker Compose
El archivo `docker-compose.yml` ya está configurado con:
- **Usuario**: admin
- **Contraseña**: admin123
- **Base de Datos**: mydb
- **Puerto**: 5432

## 📜 Scripts Disponibles

```bash
# Desarrollo
pnpm run dev          # Inicia el servidor en modo desarrollo con hot reload

# Construcción
pnpm run build        # Compila TypeScript a JavaScript
pnpm run start        # Inicia el servidor en producción

# Prisma
pnpm run prisma:dev       # Genera cliente + migra + actualiza DB
pnpm run prisma:generate  # Genera solo el cliente de Prisma
pnpm run prisma:migrate   # Ejecuta migraciones pendientes
pnpm run prisma:studio    # Abre Prisma Studio (interfaz visual)
pnpm run prisma:seed      # Pobla la DB con datos de prueba

# Base de datos
docker-compose up -d      # Levanta PostgreSQL en Docker
docker-compose down       # Detiene y elimina containers
```

## 🌐 Endpoints API

### Órdenes (`/api/order`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/order` | Obtener todas las órdenes |
| `POST` | `/api/order` | Crear nueva orden |
| `GET` | `/api/order/:id` | Obtener orden por ID |
| `PUT` | `/api/order/:id/status` | Actualizar el estado de la orden |

### Técnicos (`/api/technician`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/technician` | Obtener todos los técnicos |

### Ejemplo de Request - Crear Orden

```json
POST /api/order
{
  "title": "Reparación de laptop",
  "description": "Laptop Dell con pantalla rota",
  "client": "Juan Pérez",
  "priority": "high",
  "technicianId": 1
}
```

## 🗃️ Base de Datos

### Modelos Principales

- **Order**: Órdenes de servicio
- **Technician**: Técnicos disponibles
- **OrderHistory**: Historial de cambios

### Estados de Orden
- `pending` - Pendiente
- `in_progress` - En progreso
- `completed` - Completada
- `canceled` - Cancelada

### Prioridades
- `low` - Baja
- `medium` - Media
- `high` - Alta
- `urgent` - Urgente

### Acceder a Prisma Studio
```bash
pnpm run prisma:studio
```
Abrirá una interfaz web en `http://localhost:5555` para visualizar y editar datos.

## 🔧 Solución de Problemas

### Error de conexión a PostgreSQL
```bash
# Verifica que Docker esté corriendo
docker-compose ps

# Reinicia los containers
docker-compose down && docker-compose up -d

# Verifica los logs
docker-compose logs postgres
```

### Error de migraciones
```bash
# Resetea la base de datos (⚠️ CUIDADO: Elimina todos los datos)
pnpm prisma migrate reset

# Luego ejecuta
pnpm run prisma:dev
```

### Puerto ocupado
```bash
# Cambia el puerto en .env
PORT=3001

# O mata el proceso que usa el puerto 3000
lsof -ti:3000 | xargs kill -9
```

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── config/          # Configuraciones
│   ├── generated/       # Código generado por Prisma
│   ├── middlewares/     # Middlewares de Express
│   ├── modules/         # Módulos de la aplicación
│   │   ├── order/       # Lógica de órdenes
│   │   └── technician/  # Lógica de técnicos
│   ├── utils/           # Utilidades
│   └── index.ts         # Punto de entrada
├── prisma/
│   ├── migrations/      # Migraciones de DB
│   ├── seeds/           # Datos iniciales
│   └── schema.prisma    # Esquema de la DB
├── docker-compose.yml   # Configuración de Docker
└── README.md           # Este archivo
```

---

🎯 ** Revisa los logs o abre un issue.