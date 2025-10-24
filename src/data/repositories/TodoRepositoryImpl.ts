// 🟢 REPOSITORY IMPLEMENTATION: Implementa la interfaz del dominio
// usando un data source específico

import { CreateTodoDTO, Todo, UpdateTodoDTO } from "@/src/domain/entities/Todo";
import { TodoRepository } from "@/src/domain/repositories/TodoRepository";
import { SQLiteTodoDataSource } from "../datasources/SQLiteTodoDataSource";

export class TodoRepositoryImpl implements TodoRepository {
  constructor(private dataSource: SQLiteTodoDataSource) {}

  async getAll(): Promise<Todo[]> {
    return await this.dataSource.getAllTodos();
  }

  async getById(id: number): Promise<Todo | null> {
    return await this.dataSource.getTodoById(id);
  }

  async create(data: CreateTodoDTO): Promise<Todo> {
    return await this.dataSource.createTodo(data.title);
  }

  async update(data: UpdateTodoDTO): Promise<Todo> {
    return await this.dataSource.updateTodo(
      data.id,
      data.completed,
      data.title
    );
  }

  async delete(id: number): Promise<void> {
    await this.dataSource.deleteTodo(id);
  }
}

// 🟢 BENEFICIO: Esta clase es la única que conoce SQLiteTodoDataSource
// Si cambiamos a Firebase, solo cambiamos esta clase
