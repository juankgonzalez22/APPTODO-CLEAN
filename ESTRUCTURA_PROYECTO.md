# 📁 Estructura Completa del Proyecto TodoApp

## 🌳 Árbol de Directorios

```
TodoApp/
│
├── 📱 app/                                    # Expo Router - File-based routing
│   ├── (tabs)/                                # Grupo de navegación por tabs
│   │   └── todos.tsx                          # Pantalla principal de tareas
│   └── _layout.tsx                            # Layout raíz con inicialización
│
├── 🏗️ src/                                    # Clean Architecture
│   ├── domain/                                # 🔵 Capa de Dominio (Reglas de Negocio)
│   │   ├── entities/
│   │   │   └── Todo.ts                        # Entidad Todo + DTOs
│   │   ├── repositories/
│   │   │   └── TodoRepository.ts              # Interfaz del repositorio (contrato)
│   │   └── usecases/
│   │       ├── CreateTodo.ts                  # Caso de uso: Crear tarea
│   │       ├── DeleteTodo.ts                  # Caso de uso: Eliminar tarea
│   │       ├── GetAllTodos.ts                 # Caso de uso: Obtener todas las tareas
│   │       └── ToggleTodo.ts                  # Caso de uso: Marcar completado/incompleto
│   │
│   ├── data/                                  # 🟢 Capa de Datos (Implementaciones)
│   │   ├── datasources/
│   │   │   └── SQLiteTodoDataSource.ts        # Acceso directo a SQLite
│   │   └── repositories/
│   │       └── TodoRepositoryImpl.ts          # Implementación del repositorio
│   │
│   ├── di/                                    # 🟡 Inyección de Dependencias
│   │   └── container.ts                       # Contenedor DI (conecta todas las capas)
│   │
│   ├── presentation/                          # 🟣 Capa de Presentación
│   │   ├── hooks/
│   │   │   └── useTodos.ts                    # React Hook customizado para UI
│   │   └── styles/
│   │       └── todos.styles.ts                # Estilos separados con temas
│   │
│   └── README.md                              # Documentación de Clean Architecture
│
├── 🎨 assets/                                 # Recursos estáticos
│   ├── fonts/
│   │   └── SpaceMono-Regular.ttf              # Fuente personalizada
│   └── images/                                # Imágenes, iconos, splash
│       ├── adaptive-icon.png
│       ├── favicon.png
│       ├── icon.png
│       ├── partial-react-logo.png
│       ├── react-logo.png
│       └── splash-icon.png
│
├── 🔧 hooks/                                  # Hooks compartidos de Expo
│   ├── use-color-scheme.ts                    # Detecta dark/light mode (universal)
│   ├── use-color-scheme.web.ts                # Versión web del hook
│   └── use-theme-color.ts                     # Obtiene colores del tema
│
├── 📝 scripts/                                # Scripts de utilidad
│   └── reset-project.js                       # Script para resetear el proyecto
│
├── ⚙️ Archivos de Configuración
│   ├── .gitignore                             # Archivos ignorados por Git
│   ├── app.json                               # Configuración de Expo
│   ├── package.json                           # Dependencias y scripts npm
│   ├── package-lock.json                      # Lock file de dependencias
│   ├── tsconfig.json                          # Configuración de TypeScript
│   ├── eslint.config.js                       # Configuración de ESLint
│   ├── expo-env.d.ts                          # Tipos de TypeScript para Expo
│   ├── CLAUDE.md                              # Instrucciones para Claude Code
│   └── README.md                              # Documentación del proyecto
│
└── 📦 Generados/Caché
    ├── .expo/                                 # Caché de Expo
    ├── .git/                                  # Repositorio Git
    ├── .vscode/                               # Configuración de VSCode
    ├── .claude/                               # Configuración de Claude Code
    └── node_modules/                          # Dependencias instaladas
```

---

## 📋 Descripción Detallada por Carpeta

### 📱 `app/` - Expo Router (Rutas y Pantallas)

**Propósito**: Define la estructura de navegación de la aplicación usando file-based routing.

#### `app/_layout.tsx`
- **Qué hace**: Layout raíz de toda la aplicación
- **Responsabilidades**:
  - Inicializa el contenedor de dependencias (`container.initialize()`)
  - Carga las fuentes personalizadas
  - Configura el tema (dark/light mode)
  - Muestra loading mientras inicializa
  - Define la navegación Stack

#### `app/(tabs)/todos.tsx`
- **Qué hace**: Pantalla principal de la aplicación
- **Responsabilidades**:
  - Muestra la lista de tareas (TODOs)
  - Permite agregar, completar y eliminar tareas
  - Usa el hook `useTodos` para la lógica
  - Usa estilos separados de `todos.styles.ts`
- **Clean Architecture**: Esta es la capa de **UI/Presentación**

---

### 🏗️ `src/` - Clean Architecture

#### 🔵 `src/domain/` - Capa de Dominio (Núcleo del Negocio)

**Regla de Oro**: Esta capa **NO depende de nada externo**. Es el corazón de la aplicación.

##### `src/domain/entities/Todo.ts`
- **Qué hace**: Define los modelos de datos puros
- **Contiene**:
  - `interface Todo`: Estructura de una tarea
  - `interface CreateTodoDTO`: Datos para crear una tarea
  - `interface UpdateTodoDTO`: Datos para actualizar una tarea
- **NO tiene**: Lógica de base de datos, React, o cualquier framework

##### `src/domain/repositories/TodoRepository.ts`
- **Qué hace**: Define el **contrato** (interfaz) del repositorio
- **Es como un blueprint**: Dice QUÉ operaciones existen, NO cómo se implementan
- **Operaciones**:
  ```typescript
  getAll(): Promise<Todo[]>
  getById(id: number): Promise<Todo | null>
  create(todo: CreateTodoDTO): Promise<Todo>
  update(todo: UpdateTodoDTO): Promise<Todo>
  delete(id: number): Promise<void>
  ```
- **Ventaja**: Podemos cambiar SQLite por Firebase sin tocar esta interfaz

##### `src/domain/usecases/` - Casos de Uso

**Qué son**: La lógica de negocio específica de la aplicación. Orquestan operaciones.

- **`CreateTodo.ts`**:
  - Valida que el título no esté vacío
  - Valida longitud máxima
  - Crea la tarea usando el repositorio

- **`GetAllTodos.ts`**:
  - Obtiene todas las tareas del repositorio

- **`ToggleTodo.ts`**:
  - Busca la tarea por ID
  - Invierte el estado `completed`
  - Actualiza en el repositorio

- **`DeleteTodo.ts`**:
  - Elimina una tarea por ID

**Patrón**: Cada caso de uso tiene un método `execute()` que realiza UNA acción específica.

---

#### 🟢 `src/data/` - Capa de Datos (Implementaciones)

**Propósito**: Implementa las interfaces del dominio con tecnologías concretas.

##### `src/data/datasources/SQLiteTodoDataSource.ts`
- **Qué hace**: Acceso directo a la base de datos SQLite
- **Responsabilidades**:
  - Inicializa la base de datos (`initialize()`)
  - Crea la tabla `todos` si no existe
  - Ejecuta queries SQL (SELECT, INSERT, UPDATE, DELETE)
  - Convierte datos de BD al formato de entidades
- **ES la única clase que conoce SQLite**
- **Métodos**:
  - `getAllTodos()`: SELECT * FROM todos
  - `createTodo()`: INSERT INTO todos
  - `updateTodo()`: UPDATE todos SET...
  - `deleteTodo()`: DELETE FROM todos

##### `src/data/repositories/TodoRepositoryImpl.ts`
- **Qué hace**: Implementa la interfaz `TodoRepository`
- **Responsabilidades**:
  - Delega operaciones al `SQLiteTodoDataSource`
  - Adapta los métodos del datasource a la interfaz del repositorio
- **Patrón Adapter**: Conecta el dominio con la fuente de datos

---

#### 🟡 `src/di/container.ts` - Dependency Injection

**Qué hace**: Punto central que conecta TODAS las capas de la aplicación.

**Patrón Singleton**: Solo existe una instancia del contenedor en toda la app.

**Responsabilidades**:
1. **Crear las instancias**:
   ```typescript
   _dataSource = new SQLiteTodoDataSource()
   _repository = new TodoRepositoryImpl(_dataSource)
   ```

2. **Proporcionar casos de uso**:
   ```typescript
   get createTodo() { return new CreateTodo(this._repository) }
   get getAllTodos() { return new GetAllTodos(this._repository) }
   ```

3. **Inicializar la BD**:
   ```typescript
   await this._dataSource.initialize()
   ```

**Cómo se usa**:
```typescript
import { container } from '@/src/di/container';

// En _layout.tsx
await container.initialize();

// En cualquier lugar
const todos = await container.getAllTodos.execute();
```

---

#### 🟣 `src/presentation/` - Capa de Presentación

##### `src/presentation/hooks/useTodos.ts`
- **Qué hace**: React Hook que conecta la UI con la lógica de negocio
- **Estado que maneja**:
  - `todos`: Lista de tareas
  - `loading`: Estado de carga
  - `error`: Mensajes de error
- **Funciones que expone**:
  - `addTodo(title)`: Agrega una tarea
  - `toggleTodo(id)`: Marca como completada/incompleta
  - `deleteTodo(id)`: Elimina una tarea
  - `refresh()`: Recarga la lista
- **Conecta con**: `container.createTodo.execute()`, etc.
- **Ventaja**: La UI NO conoce SQLite, repositorios ni casos de uso

##### `src/presentation/styles/todos.styles.ts`
- **Qué hace**: Define los estilos de la pantalla de tareas
- **Características**:
  - **Factory Pattern**: `createStyles(theme)` genera estilos dinámicos
  - **Temas predefinidos**: `defaultLightTheme`, `defaultDarkTheme`
  - **Type Safety**: Interface `TodosTheme` con TypeScript
  - **Soporte Dark Mode**: Los estilos cambian según el tema
- **Ventaja**: Los estilos están separados del componente

---

### 🎨 `assets/` - Recursos Estáticos

- **fonts/**: Fuentes personalizadas (SpaceMono)
- **images/**: Iconos, splash screens, logos
- **Procesados por Expo**: Se optimizan automáticamente

---

### 🔧 `hooks/` - Hooks de Expo

**NO confundir con `src/presentation/hooks/`**

- **`use-color-scheme.ts`**: Detecta si el usuario tiene dark/light mode
- **`use-color-scheme.web.ts`**: Versión específica para web
- **`use-theme-color.ts`**: Obtiene colores del tema actual

Estos hooks son **genéricos de Expo**, no específicos de la app.

---

### 📝 `scripts/` - Scripts de Utilidad

- **`reset-project.js`**: Script para limpiar el proyecto y empezar de cero

---

## ⚙️ Archivos de Configuración

### `package.json`
- **Qué hace**: Define las dependencias y scripts del proyecto
- **Scripts principales**:
  - `npm start`: Inicia Expo
  - `npm run android`: Compila para Android
  - `npm run ios`: Compila para iOS
  - `npm run web`: Inicia versión web
  - `npm run lint`: Ejecuta ESLint

### `tsconfig.json`
- **Qué hace**: Configuración de TypeScript
- **Path alias importante**:
  ```json
  "@/*": ["./*"]
  ```
  Permite usar `@/src/...` en lugar de `../../../src/...`

### `app.json`
- **Qué hace**: Configuración de Expo
- **Configuraciones importantes**:
  - `expo.newArchEnabled: true`: Usa la nueva arquitectura de React Native
  - `expo.plugins`: Incluye expo-router y expo-sqlite
  - `expo.experiments.reactCompiler: true`: Habilita React Compiler

### `CLAUDE.md`
- **Qué hace**: Instrucciones para Claude Code sobre cómo trabajar con este proyecto
- **Contiene**: Arquitectura, comandos, convenciones, etc.

---

## 🔄 Flujo de Datos Completo

### Ejemplo: Usuario agrega una tarea "Comprar leche"

```
1. UI (todos.tsx)
   │
   │  Usuario presiona el botón "+"
   │
   ↓
2. Hook (useTodos.ts)
   │
   │  addTodo("Comprar leche")
   │
   ↓
3. Container (container.ts)
   │
   │  container.createTodo.execute({ title: "Comprar leche" })
   │
   ↓
4. Use Case (CreateTodo.ts)
   │
   │  - Valida: título no vacío ✓
   │  - Valida: longitud < 200 caracteres ✓
   │  - Llama al repositorio
   │
   ↓
5. Repository (TodoRepositoryImpl.ts)
   │
   │  - Delega al datasource
   │
   ↓
6. DataSource (SQLiteTodoDataSource.ts)
   │
   │  - Ejecuta: INSERT INTO todos (title, completed, createdAt) VALUES (...)
   │  - Retorna el nuevo Todo con ID
   │
   ↓
7. Vuelta al Hook
   │
   │  - Actualiza el estado local
   │  - La UI se re-renderiza automáticamente
   │
   ↓
8. UI muestra la nueva tarea ✅
```

---

## 🎯 Ventajas de Esta Arquitectura

### ✅ Separación de Responsabilidades
- **UI** solo renderiza
- **Hooks** manejan estado
- **Use Cases** contienen lógica de negocio
- **DataSource** accede a la BD

### ✅ Testabilidad
Cada capa se puede probar independientemente:
```typescript
// Test del Use Case (sin BD real)
const mockRepository = { create: jest.fn() };
const useCase = new CreateTodo(mockRepository);
await useCase.execute({ title: "Test" });
```

### ✅ Mantenibilidad
- Cambiar SQLite por Firebase: Solo tocas `data/`
- Cambiar la UI: Solo tocas `app/` y `presentation/`
- Agregar validaciones: Solo tocas `domain/usecases/`

### ✅ Escalabilidad
Agregar nuevas features es fácil:
1. Crea la entidad en `domain/entities/`
2. Crea el repositorio en `domain/repositories/`
3. Crea los use cases en `domain/usecases/`
4. Implementa en `data/`
5. Registra en `di/container.ts`
6. Crea el hook en `presentation/hooks/`
7. Usa en la UI

### ✅ Independencia de Frameworks
- La lógica de negocio NO depende de React Native
- Podrías reutilizar `domain/` en una app web React

---

## 🚀 Comandos Principales

```bash
# Instalar dependencias
npm install

# Iniciar desarrollo
npm start

# Android
npm run android

# iOS
npm run ios

# Web
npm run web

# Linter
npm run lint

# Resetear proyecto
npm run reset-project
```

---

## 📚 Recursos Adicionales

- **Clean Architecture**: `src/README.md`
- **Expo Router**: https://docs.expo.dev/router/introduction/
- **React Native**: https://reactnative.dev/
- **TypeScript**: https://www.typescriptlang.org/

---

**Creado con Clean Architecture + Expo Router + TypeScript**
