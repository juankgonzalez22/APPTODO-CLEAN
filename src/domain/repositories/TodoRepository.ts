// 🟢 CONTRATO: Define QUÉ operaciones existen, no CÓMO se implementan
// Esta es la clave de Clean Architecture

import { CreateTodoDTO, Todo, UpdateTodoDTO } from "../entities/Todo";

export interface TodoRepository {
  getAll(): Promise<Todo[]>;
  getById(id: number): Promise<Todo | null>;
  create(todo: CreateTodoDTO): Promise<Todo>;
  update(todo: UpdateTodoDTO): Promise<Todo>;
  delete(id: number): Promise<void>;
}

// 🟢 BENEFICIO: Cualquier clase que implemente esta interfaz
// puede ser usada sin cambiar el código que la usa
