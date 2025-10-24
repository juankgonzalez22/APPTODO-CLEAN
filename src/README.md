# Clean Architecture - Estructura del Proyecto

## 📁 Estructura de Directorios

```
src/
├── domain/              # 🔵 Capa de Dominio (Reglas de Negocio)
│   ├── entities/        # Modelos de negocio
│   │   └── Todo.ts
│   ├── repositories/    # Interfaces (contratos)
│   │   └── TodoRepository.ts
│   └── usecases/        # Casos de uso (lógica de negocio)
│       ├── CreateTodo.ts
│       ├── GetAllTodos.ts
│       ├── ToggleTodo.ts
│       └── DeleteTodo.ts
│
├── data/                # 🟢 Capa de Datos (Implementación)
│   ├── datasources/     # Acceso a fuentes de datos
│   │   └── SQLiteTodoDataSource.ts
│   └── repositories/    # Implementación de interfaces del dominio
│       └── TodoRepositoryImpl.ts
│
├── di/                  # 🟡 Inyección de Dependencias
│   └── container.ts     # Conecta todas las capas
│
└── presentation/        # 🟣 Capa de Presentación (UI)
    ├── hooks/           # React Hooks
    │   └── useTodos.ts
    └── styles/          # Estilos separados
        └── todos.styles.ts
```

## 🔄 Flujo de Dependencias

```
Presentation → Domain ← Data
     ↓           ↓        ↓
  Hooks     Use Cases  Repository
     ↓           ↓        ↓
Components   Entities  DataSource
                          ↓
                       SQLite
```

### Regla de Oro
**Las capas internas NO conocen las capas externas**

- ✅ **Presentation** puede importar desde **Domain**
- ✅ **Data** puede importar desde **Domain**
- ❌ **Domain** NO puede importar desde **Data** ni **Presentation**

## 🎯 Cómo Usar Esta Arquitectura

### 1. Agregar una Nueva Entidad

**Crear en `domain/entities/`**:
```typescript
// domain/entities/User.ts
export interface User {
  id: number;
  name: string;
  email: string;
}
```

### 2. Crear el Repositorio (Contrato)

**Crear en `domain/repositories/`**:
```typescript
// domain/repositories/UserRepository.ts
import { User } from '../entities/User';

export interface UserRepository {
  getAll(): Promise<User[]>;
  getById(id: number): Promise<User | null>;
  create(user: CreateUserDTO): Promise<User>;
}
```

### 3. Crear el Use Case

**Crear en `domain/usecases/`**:
```typescript
// domain/usecases/GetAllUsers.ts
import { User } from '../entities/User';
import { UserRepository } from '../repositories/UserRepository';

export class GetAllUsers {
  constructor(private repository: UserRepository) {}

  async execute(): Promise<User[]> {
    return await this.repository.getAll();
  }
}
```

### 4. Implementar el DataSource

**Crear en `data/datasources/`**:
```typescript
// data/datasources/SQLiteUserDataSource.ts
import { User } from '@/src/domain/entities/User';
import * as SQLite from 'expo-sqlite';

export class SQLiteUserDataSource {
  // Implementación con SQLite
}
```

### 5. Implementar el Repository

**Crear en `data/repositories/`**:
```typescript
// data/repositories/UserRepositoryImpl.ts
import { UserRepository } from '@/src/domain/repositories/UserRepository';
import { SQLiteUserDataSource } from '../datasources/SQLiteUserDataSource';

export class UserRepositoryImpl implements UserRepository {
  constructor(private dataSource: SQLiteUserDataSource) {}

  async getAll(): Promise<User[]> {
    return await this.dataSource.getAllUsers();
  }
}
```

### 6. Registrar en el Container

**Actualizar `di/container.ts`**:
```typescript
import { SQLiteUserDataSource } from '@/src/data/datasources/SQLiteUserDataSource';
import { UserRepositoryImpl } from '@/src/data/repositories/UserRepositoryImpl';
import { GetAllUsers } from '@/src/domain/usecases/GetAllUsers';

class DIContainer {
  private _userRepository: UserRepositoryImpl | null = null;

  async initialize(): Promise<void> {
    const userDataSource = new SQLiteUserDataSource();
    this._userRepository = new UserRepositoryImpl(userDataSource);
  }

  get getAllUsers(): GetAllUsers {
    if (!this._userRepository) throw new Error("Container not initialized");
    return new GetAllUsers(this._userRepository);
  }
}
```

### 7. Crear el Hook de Presentación

**Crear en `presentation/hooks/`**:
```typescript
// presentation/hooks/useUsers.ts
import { container } from '@/src/di/container';
import { User } from '@/src/domain/entities/User';
import { useState, useEffect } from 'react';

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const load = async () => {
      const result = await container.getAllUsers.execute();
      setUsers(result);
    };
    load();
  }, []);

  return { users };
};
```

### 8. Usar en la UI

**En `app/(tabs)/users.tsx`**:
```typescript
import { useUsers } from '@/src/presentation/hooks/useUsers';

export default function UsersScreen() {
  const { users } = useUsers();

  return (
    <View>
      {users.map(user => (
        <Text key={user.id}>{user.name}</Text>
      ))}
    </View>
  );
}
```

## ✅ Ventajas de Esta Arquitectura

1. **Testabilidad**: Cada capa se prueba independientemente
2. **Mantenibilidad**: Cambios en una capa no afectan otras
3. **Escalabilidad**: Fácil agregar nuevas features
4. **Reutilización**: Los use cases son reutilizables
5. **Independencia**: La lógica no depende de frameworks

## 🚫 Por Qué NO Está en `app/`

Expo Router interpreta **todos los archivos en `app/`** como rutas/pantallas. Por eso:

- ✅ `app/(tabs)/todos.tsx` → Es una pantalla
- ✅ `app/_layout.tsx` → Es un layout
- ❌ `app/domain/entities/Todo.ts` → NO es una pantalla (causaba warnings)

**Solución**: Mover la arquitectura a `src/` que está fuera de Expo Router.

## 📝 Imports

Todos los imports usan el alias `@/src/`:

```typescript
// ✅ Correcto
import { Todo } from '@/src/domain/entities/Todo';
import { useTodos } from '@/src/presentation/hooks/useTodos';

// ❌ Incorrecto (viejo)
import { Todo } from '@/app/domain/entities/Todo';
```

## 🔧 Configuración

El alias `@/` está configurado en `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

Esto permite usar `@/src/...` para importar desde cualquier lugar del proyecto.
