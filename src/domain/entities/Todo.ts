// 🟢 ENTIDAD: Objeto de negocio puro, sin lógica de persistencia

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date;
}

export interface CreateTodoDTO {
  title: string;
}

export interface UpdateTodoDTO {
  id: number;
  completed?: boolean;
  title?: string;
}
