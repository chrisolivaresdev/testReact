# React Auth App - Prueba Técnica

Aplicación construida en React con TypeScript que integra funcionalidad de autenticación, manejo de sesiones y consumo de APIs protegidas.

## Requisitos Previos

- Node.js (v16 o superior)
- npm (Node Package Manager)

## Instalación y Ejecución

1. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```

2. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

La aplicación estará corriendo obligatoriamente en el puerto **8080**, tal y como ha sido configurado en VITE (`http://localhost:8080`).

## Decisiones Técnicas

- **Stack Tecnológico**: React 18, TypeScript, Vite. Se seleccionó Vite por su inigualable velocidad en el HMR (Hot Module Replacement) y un bundler optimizado, ideal para escalar el proyecto rápidamente.
- **Routing**: Uso de `react-router-dom` v6 para un control declarativo de rutas y facilitar el establecimiento de Protected Routes que encapsulan la lógica de acceso validando tokens.
- **Gestión de Estado / Auth**: Se optó por la API `Context` (AuthContext) de React para manejar la autenticación de manera global, debido a que el alcance del estado de sesión es manejable y reduce el boilerplate excesivo que requeriría una dependencia externa como Redux.
- **Consumo de API y Tokens**: El consumo REST se maneja a través de una instancia dedicada de `axios` (`services/api.ts`). Se ha configurado el uso de **interceptors** de axios que añaden de forma transparente el `access_token` en el Authorization Header, además incluye un mecanismo automatizado de reintento de requests y refresco de tokens, asegurando que si la API retorna 401 y existe un `refresh_token`, la sesión se renueve sin afectar la experiencia de usuario (failover silencioso).
- **Estilos / UX**: Se han implementado estilos mediante variables nativas CSS (Vanilla CSS) siguiendo prácticas modernas de UI. El diseño de interfaces prioriza una apariencia sofisticada ("premium UI"), con feedback visual constante mediante loaders, animaciones suaves y manejo explícito de estados de error/éxito (usando íconos de `lucide-react`). No se utilizo librerías de componentes UI pesadas a fin de obtener el máximo control de renderizado y diseño.

## Estructura de Directorios

- `src/components/` - Componentes reutilizables o estructurales (ej: ProtectedRoutes)
- `src/context/` - Manejo de estados y contextos globales de la aplicación
- `src/pages/` - Componentes tipo vista y navegación (Login, ForgotPassword, etc.)
- `src/services/` - Servicios generales, clientes HTTP y lógica de interceptors

## Puerto de ejecución

El puerto de esta aplicación ha sido estrictamente forzado mediante el componente `vite.config.ts`, por lo que al ejecutar `npm run dev` el sistema se vinculará localmente siempre a:
http://localhost:8080
