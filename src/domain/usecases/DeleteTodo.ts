import { TodoRepository } from "../repositories/TodoRepository";

export class DeleteTodo {
  constructor(private repository: TodoRepository) {}

  async execute(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}
