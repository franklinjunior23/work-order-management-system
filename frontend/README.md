
## 🛠️ Tecnologías

### Core
- **Framework**: React 19
- **Lenguaje**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4

### Estado y Data
- **Estado Global**: Redux Toolkit
- **HTTP Client**: Axios
- **Validación**: Zod
- **Fechas**: date-fns

### UI/UX
- **Iconos**: Lucide React
- **Notificaciones**: Sonner
- **Componentes**: Sistema propio modulares
- **Animaciones**: CSS Transitions

### Desarrollo
- **Linting**: ESLint 9
- **Types**: TypeScript 5.9
- **Package Manager**: pnpm

## 📋 Requisitos Previos

- [Node.js](https://nodejs.org/) (v18 o superior)
- [pnpm](https://pnpm.io/) (recomendado) o npm
- **Backend corriendo** en `http://localhost:3000`

## 🚀 Instalación

### 1. Instalar dependencias
```bash
cd frontend
pnpm install
# o
npm install
```

### 2. Configurar variables de entorno
Copia el archivo de ejemplo y configura las variables:

```bash
cp .env.example .env
```

### 3. Verificar el Backend
Asegúrate de que el backend esté corriendo en `http://localhost:3000`

### 4. Iniciar el servidor de desarrollo
```bash
pnpm run dev
```

¡La aplicación estará corriendo en `http://localhost:5173`! 🎉

## ⚙️ Configuración

### Archivo `.env`
```env
# API Backend URL
VITE_API_URL=http://localhost:3000

# Modo de desarrollo
VITE_NODE_ENV=development

# Otras configuraciones opcionales
# VITE_APP_TITLE="Sistema de Órdenes"
# VITE_DEBUG=true
```

### Tailwind CSS
El proyecto usa **Tailwind CSS 4** con configuración personalizada para:
- Sistema de colores consistente
- Componentes UI reutilizables
- Responsive breakpoints
- Animaciones custom

## 📜 Scripts Disponibles

```bash
# Desarrollo
pnpm run dev          # Servidor de desarrollo con HMR

# Construcción
pnpm run build        # Build optimizado para producción
pnpm run preview      # Preview del build local

# Calidad de Código
pnpm run lint         # Ejecuta ESLint
pnpm run lint:fix     # Arregla problemas de ESLint automáticamente
pnpm run type-check   # Verificación de tipos TypeScript

# Utilidades
pnpm run clean        # Limpia node_modules y dist
```

## 🗃️ Estado Global

### Redux Toolkit Store

#### Orders Slice
```typescript
interface OrderState {
  orders: IOrder[];
  loading: boolean;
  error: string | null;
}
```

#### Acciones Disponibles
- `getOrders()` - Obtener todas las órdenes
- `createOrder(orderData)` - Crear nueva orden
- `updateOrder(id, data)` - Actualizar orden
- `deleteOrder(id)` - Eliminar orden

### Uso en Componentes
```typescript
// Hook para usar el store
const { orders, loading, error } = useAppSelector(state => state.orders);
const dispatch = useAppDispatch();

// Dispatching acciones
dispatch(getOrders());
```

## 🎯 Funcionalidades

### ✅ Gestión de Órdenes
- **Listar órdenes** con tabla responsive
- **Crear órdenes** con formulario validado
- **Editar órdenes** con actualización en tiempo real
- **Eliminar órdenes** con confirmación

### 🔍 Búsqueda y Filtros
- **Búsqueda por texto** en título y descripción
- **Filtro por estado** (Pendiente, En Progreso, Completada, Cancelada)
### 📊 Visualización
- **Vista de tarjetas** para móviles
- **Skeleton loading** durante cargas
- **Estados vacíos** informativos

### 🎨 Componentes UI
- **Icon Select** para espacios reducidos
- **Form Validation** con Zod

### 📱 Responsive Design
- **Mobile-first** approach
- **Touch-friendly** interfaces


## 🚀 Build y Deployment

### Build para Producción
```bash
pnpm run build
```

### Preview Local
```bash
pnpm run preview
```

## 🔍 Debugging y Desarrollo


### Logging
```typescript
// En desarrollo
console.log('Debug info:', data);

// Con variable de entorno
if (import.meta.env.VITE_DEBUG) {
  console.log('Debug mode enabled');
}
```
