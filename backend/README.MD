📁 1. Generar el cliente de Prisma
pnpm prisma generate

Genera el cliente de Prisma (@prisma/client) basado en el archivo schema.prisma.

Se debe ejecutar cuando:

Se modifica el schema.prisma

Se instala Prisma o después de migraciones

🛠 2. Crear y aplicar migraciones durante el desarrollo
pnpm prisma migrate dev

Crea una nueva migración basada en los cambios del schema.prisma y la aplica automáticamente a la base de datos.

Este comando:

Genera una migración en /prisma/migrations

Actualiza la base de datos en desarrollo

Vuelve a generar el cliente Prisma

Uso típico cada vez que cambias el modelo:

pnpm prisma migrate dev --name cambia-lo-que-hice

🧪 3. Sincronizar el esquema sin migraciones
pnpm prisma db push

Sincroniza el esquema del proyecto con la base de datos sin crear migraciones.

Útil para:

Prototipos

Desarrollo rápido

Bases temporales

⚠ No recomendado para producción.

🔁 4. Reiniciar la base de datos
pnpm prisma migrate reset

Reinicia la base de datos completa:

Elimina todas las tablas

Ejecuta todas las migraciones desde cero

Corre seeds si existen

Agrega --force para evitar preguntas:

pnpm prisma migrate reset --force

🔍 5. Explorar la base de datos visualmente
pnpm prisma studio

Abre una interfaz gráfica para ver y editar los datos en la base de datos.

Ideal para validar que el backend está guardando bien la información.

🚀 6. Aplicar migraciones en producción
pnpm prisma migrate deploy

Aplica todas las migraciones pendientes en un entorno de producción.

No crea migraciones nuevas, solo ejecuta las que existen.

🌱 7. Ejecutar seeds
pnpm prisma db seed

Corre el archivo configurado como semilla (prisma/seed.ts o .js).

Sirve para insertar datos iniciales:

Usuarios

Estados

Roles

Datos de prueba