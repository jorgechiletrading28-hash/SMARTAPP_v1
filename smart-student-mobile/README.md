# 📱 Smart Student Mobile

Aplicación móvil para la plataforma educativa Smart Student, desarrollada con **React Native + Expo**.

## 🚀 Características

- ✅ **Autenticación** con Firebase
- 📊 **Dashboard** con estadísticas en tiempo real
- 📚 **Gestión de Tareas** - Ver, filtrar y entregar tareas
- 📈 **Calificaciones** - Consulta de notas y promedios
- 👤 **Perfil de Usuario** - Información personal y configuración
- 🔔 **Notificaciones** - Alertas de tareas y calificaciones

## 📋 Requisitos

- Node.js 18+
- npm o yarn
- Expo CLI
- iOS Simulator (Mac) o Android Emulator

## 🛠️ Instalación

```bash
# 1. Navegar al directorio
cd smart-student-mobile

# 2. Instalar dependencias
npm install

# 3. Iniciar la aplicación
npx expo start
```

## 📱 Ejecutar en dispositivo

### Android
```bash
npx expo start --android
```

### iOS
```bash
npx expo start --ios
```

### Web (para desarrollo)
```bash
npx expo start --web
```

## 📁 Estructura del Proyecto

```
smart-student-mobile/
├── App.tsx                 # Punto de entrada
├── app.json               # Configuración de Expo
├── src/
│   ├── components/        # Componentes reutilizables
│   │   └── ui/           # Componentes de UI base
│   ├── config/           # Configuración (Firebase, etc.)
│   ├── contexts/         # Context providers (Auth, etc.)
│   ├── hooks/            # Custom hooks
│   ├── navigation/       # Navegación de la app
│   ├── screens/          # Pantallas de la aplicación
│   │   ├── auth/        # Login, Register
│   │   ├── dashboard/   # Home
│   │   ├── grades/      # Calificaciones
│   │   ├── tasks/       # Tareas
│   │   └── profile/     # Perfil de usuario
│   ├── services/         # Servicios (API, Firebase)
│   ├── theme/            # Tema y estilos globales
│   └── types/            # Tipos TypeScript
└── assets/               # Imágenes y recursos
```

## 🔧 Tecnologías

| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| React Native | 0.76+ | Framework móvil |
| Expo | 54 | Plataforma de desarrollo |
| TypeScript | 5.x | Tipado estático |
| Firebase | 11.x | Backend y autenticación |
| React Navigation | 6.x | Navegación |

## 🔐 Configuración de Firebase

La app está conectada al mismo backend Firebase que la versión web:

```typescript
// src/config/firebase.ts
const firebaseConfig = {
  apiKey: "...",
  authDomain: "superjf1234-e9cbc.firebaseapp.com",
  projectId: "superjf1234-e9cbc",
  // ...
};
```

## 📱 Pantallas Principales

### 🏠 Home (Dashboard)
- Saludo personalizado según rol
- Estadísticas rápidas (promedio, asistencia, tareas)
- Acciones rápidas
- Actividad reciente

### 📚 Tareas
- Lista de tareas por estado
- Filtros (Todas, Pendientes, Entregadas, Calificadas)
- Resumen de tareas

### 📊 Calificaciones
- Promedio general
- Promedio por asignatura
- Historial de calificaciones

### 👤 Perfil
- Información del usuario
- Datos académicos
- Configuración
- Cerrar sesión

## 🎨 Tema y Estilos

El tema está definido en `src/theme/index.ts`:

- **Colores** por rol (admin, profesor, estudiante)
- **Colores** por asignatura
- **Tipografía** consistente
- **Espaciado** y border radius estandarizados

## 🔄 Sincronización con Web

La app móvil comparte:
- ✅ Misma base de datos Firebase
- ✅ Mismos usuarios y roles
- ✅ Mismas calificaciones y tareas
- ✅ Notificaciones en tiempo real

## 📦 Build para Producción

### Android (APK)
```bash
npx expo build:android
```

### iOS (IPA)
```bash
npx expo build:ios
```

### EAS Build (recomendado)
```bash
npm install -g eas-cli
eas build --platform all
```

## 🤝 Contribuir

1. Fork el repositorio
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es parte de Smart Student Web.

---

**Desarrollado con ❤️ para la educación**
