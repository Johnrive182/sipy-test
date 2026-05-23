# 📱 FintechSipyApp — Plataforma Fintech Premium

Bienvenido a **FintechSipyApp**, una simulación de plataforma fintech de alta fidelidad inspirada en la estética y los requerimientos de **Sipy**. Esta aplicación ha sido desarrollada bajo una arquitectura modular robusta, un sistema de diseño premium de vanguardia, y un riguroso cumplimiento de validaciones de seguridad y rendimiento.

---

## 🚀 Requisitos Previos

Antes de comenzar la instalación, asegúrate de tener configurado tu entorno de desarrollo para **React Native CLI (React Native 0.73.0)**:

| Herramienta / Entorno | Versión Mínima / Recomendada | Uso en el Proyecto |
| :--- | :--- | :--- |
| **Node.js** | `v18.0.0` o superior | Entorno de ejecución de JS y dependencias |
| **npm** | `v9.0.0` o superior | Gestor de paquetes del proyecto |
| **JDK (Java Development Kit)** | `17` (Android) | Compilación y compilado nativo de Android |
| **Android Studio** | Última versión estable | SDKs, emuladores y desarrollo para Android |
| **Xcode** (Solo macOS) | Última versión estable | SDKs, simuladores y CocoaPods para iOS |
| **CocoaPods** (Solo macOS) | `1.12` o superior | Gestor de dependencias nativas de iOS |

---

## 🛠️ Instalación y Configuración Paso a Paso

Sigue estos pasos detallados para compilar y ejecutar la aplicación en tu entorno local:

### 1. Obtener el Código
Clona este repositorio git en tu máquina de desarrollo local y navega al directorio del proyecto:
```bash
git clone <url-del-repositorio>
cd FintechSipyApp
```

### 2. Instalar Dependencias del Proyecto
Ejecuta la instalación de todos los paquetes y dependencias del sistema:
```bash
npm install
```

### 3. Configurar Variables de Entorno (`.env`)
El proyecto está integrado con la librería **`react-native-dotenv`** para gestionar configuraciones externas sin comprometer el código fuente.
Crea un archivo llamado `.env` en la raíz del proyecto (junto a `package.json`) y define la URL de la API pública:
```env
API_URL=https://dummyjson.com
```

### 4. (Solo iOS) Instalar Dependencias Nativas (CocoaPods)
Si estás en macOS y deseas compilar para iOS, navega a la carpeta nativa e instala las dependencias de CocoaPods:
```bash
cd ios
pod install
cd ..
```

---

## 🏃 Ejecución de la Aplicación

Para poner en marcha la aplicación, debes abrir una terminal para el empaquetador de JavaScript (Metro) y otra terminal para compilar el cliente nativo en tu emulador o dispositivo físico.

### Paso A: Iniciar Metro Bundler
Inicia el servidor Metro. Se recomienda usar la bandera `--reset-cache` la primera vez o cuando modifiques el archivo `.env` para asegurar que las variables se inyecten de forma limpia en el empaquete de Babel:
```bash
npm start -- --reset-cache
```

### Paso B: Compilar para Dispositivo o Emulador

* **Para Android:**
  Asegúrate de tener un emulador abierto en Android Studio o un teléfono físico conectado mediante depuración USB, y ejecuta:
  ```bash
  npm run android
  ```

* **Para iOS (Solo macOS):**
  Asegúrate de tener un simulador de iPhone abierto o tu dispositivo conectado, y ejecuta:
  ```bash
  npm run ios
  ```

### 🔑 Credenciales de Acceso Autorizadas (Pruebas)
Para ingresar a la aplicación a través de la pantalla de Login, utiliza las siguientes credenciales autorizadas por las reglas de validación:
* **Usuario (Email):** `user001`
* **Contraseña:** `user001pass`

---

## 🧪 Ejecución de Pruebas Unitarias (Jest)

El proyecto cuenta con un entorno de pruebas unitarias totalmente configurado con **Jest** y **React Test Renderer**, incluyendo mocks del almacenamiento de sesión (`AsyncStorage`), librerías de iconos y el sistema de navegación.

Para ejecutar las pruebas y certificar la integridad estructural del proyecto, ejecuta en la terminal:
```bash
npm test
```

---

## 📐 Decisiones Técnicas y Arquitectura

La aplicación fue desarrollada siguiendo los más altos estándares de ingeniería de software en React Native:

### 1. Arquitectura Basada en Características (Feature-Based)
Organizamos el código agrupando los archivos por su dominio comercial (características) y no por su tipo de archivo técnico. Esto mantiene el proyecto ordenado, desacoplado y altamente escalable:

```
src/
├── app/
│   └── navigation/        # Navegación condicional (AppNavigator) y Tab Bar
├── features/
│   ├── auth/              # Login, Hooks de mutación de acceso y servicios API
│   └── products/          # Catálogo, Detalle, Favoritos, Perfil y Home de Productos
├── shared/
│   ├── components/        # Skeletons animados, Iconos vectoriales y UI genérica
│   ├── contexts/          # AuthContext y FavoritesContext para estado global de sesión/favoritos
│   ├── theme/             # Colores base, fuentes, bordes y espaciados
│   ├── types/             # Tipado estricto de TypeScript e interfaces de negocio
│   └── utils/             # Funciones de validación de formularios puras
└── infrastructure/
    ├── http/              # Cliente Axios (httpClient) con lectura de variables de entorno
    └── storage/           # Wrapper y métodos utilitarios de AsyncStorage
```

### 2. Principios SOLID Implementados
* **Single Responsibility Principle (SRP):** Cada componente y archivo tiene una única tarea delegada. Por ejemplo, `validateLoginForm` sólo se encarga del cálculo de errores de Login; `httpClient` sólo maneja la conexión HTTP; `LoginScreen` sólo renderiza la interfaz y delega la lógica de validación a utilidades y la petición de red a custom hooks.
* **Dependency Inversion Principle (DIP):** El contexto `AuthContext` no depende de Axios ni de implementaciones concretas, sino de la abstracción `IAuthRepository`. La implementación real `authRepository` se inyecta desde `App.tsx` en tiempo de inicialización, lo que permite alternarla por un repositorio mock en pruebas de forma instantánea.

### 3. Rediseño Visual de Vanguardia (Premium Dark Theme)
* Reemplazamos la paleta de colores global en [theme/index.ts](file:///c:/Users/JOHN/Desktop/FintechSipyApp/src/shared/theme/index.ts) para lograr un modo oscuro sofisticado (`#0A1128`) inspirado en el Login original de Sipy.
* Emulamos el fondo de gradiente continuo sin dependencias nativas complejas usando **círculos difusos decorativos (`glowCircleTop` y `glowCircleBottom`) en posiciones absolutas** y opacidades dinámicas.
* Implementamos un diseño **glassmorphic** translúcido (`rgba(255,255,255,0.06)`) y bordes suaves en todas las tarjetas de productos, tablas de especificaciones e inputs.

### 4. Iconografía Vectorial Unificada
* Cambiamos todos los emojis genéricos (que se renderizan de forma inconsistente en iOS y Android) por iconos vectoriales escalables de la librería **Ionicons** (`home-outline`, `search-outline`, `heart`, `cart-outline`, `person-outline`, `pricetag-outline`), dotando a la aplicación de un lenguaje visual robusto y profesional.

### 5. Optimización del Rendimiento en Listas
* Para garantizar 60 FPS en listas infinitas, todos los elementos (`ProductCard`, `CategoryItem`) están encapsulados con `React.memo` para evitar re-renderizados innecesarios.
* Los callbacks de selección e interacción están memoizados con `useCallback`.
* Configuramos propiedades críticas de `FlatList` como `removeClippedSubviews`, `initialNumToRender`, `maxToRenderPerBatch` y `windowSize` para un renderizado ultra-rápido.

### 6. Control del Estado de Refresco (Pull-to-Refresh)
* **Solución de la animación nativa:** Trazamos un estado de carga local `refreshing` sincronizado con la resolución asíncrona de las promesas de red de React Query. Esto asegura que el spinner de recarga nativo gire de forma fluida durante todo el trayecto de la descarga y se oculte de forma orgánica únicamente al finalizar, solucionando los parpadeos o fallos comunes de sincronización.

---

## 📡 API Utilizada (DummyJSON)

La URL de base se consume desde la variable `API_URL` cargada de forma segura por el Metro Bundler:

| Endpoint de la API | Uso en el Proyecto |
| :--- | :--- |
| `POST /auth/login` | Validación de credenciales de red |
| `GET /auth/me` | Recuperación/Verificación de datos de sesión persistida |
| `GET /products` | Listado paginado (infinite scroll) con ordenación en Home y Explorar |
| `GET /products/search` | Búsqueda inteligente por texto en el catálogo |
| `GET /products/{id}` | Carga del detalle completo del producto (galería, reviews y specs) |
| `GET /products/categories` | Pestañas y listado de categorías |
| `GET /products/category/{cat}` | Filtrado por categorías con soporte de ordenación |

> ℹ️ **Nota de Integración**: Dado que la API pública DummyJSON posee un catálogo cerrado de credenciales, el login valida localmente los accesos del entregable (`user001` / `user001pass`) y posteriormente realiza la llamada HTTP a DummyJSON utilizando las credenciales asignadas al mismo perfil de usuario (`emilys` / `emilyspass` que corresponden a Emily Johnson) para mantener los datos de compra e interacción realistas.
