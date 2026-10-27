import { Injectable, inject,computed, signal } from '@angular/core';
import { Todo,TodoStatus } from '../model/todo';
import { LoggerService } from '../../services/logger.service';

let n = 1;

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private loggerService = inject(LoggerService);

  private nextId= 4;
  private readonly _todos = signal<Todo[]>([
    {
      id: 1,
      name: 'Apprendre Angular',
      content: 'Comprendre Signals',
      status: 'waiting'
    },
    {
      id: 2,
      name: 'Faire le TP',
      content: 'Développer Todo',
      status: 'in progress'
    },
    {
      id: 3,
      name: 'Installer VS Code',
      content: 'Préparer environnement',
      status: 'done'
    }
  ]);

  // Lecture publique, modification privée
  readonly todos = this._todos.asReadonly();

  // Listes calculées automatiquement
  readonly waiting = computed(() =>
    this.todos().filter(todo =>
      todo.status === 'waiting'
    )
  );

  readonly inProgress = computed(() =>
    this.todos().filter(todo =>
      todo.status === 'in progress'
    )
  );

  readonly done = computed(() =>
    this.todos().filter(todo =>
      todo.status === 'done'
    )
  );

   // Changer le statut
  updateStatus(id: number, status: TodoStatus) {

    this._todos.update(todos =>
      todos.map(todo =>
        todo.id === id
          ? { ...todo, status: status }
          : todo
      )
    );
  }

  /**
   *Elle permet d'ajouter un todo
   *
   * @param todo: Todo
   *
   */
  addTodo(name:string , content: string){
    if(!name.trim() || !content.trim())return;
    const nouveauTodo: Todo = {
      id: this.nextId++,
      name: name.trim(),
      content: content.trim(),
      status:"waiting"
    };

    this._todos.update(todos=>[
      ...todos,
      nouveauTodo
    ]);
  }

  /**
   * Delete le todo s'il existe
   *
   * @param todo: Todo
   * @returns boolean
   */
  deleteTodo(id: number) {
    this._todos.update(todos =>todos.filter(todo => todo.id !== id));
  }

  /**
   * Logger la liste des todos
   */
  logTodos() {
    this.loggerService.logger(this.todos);
  }
}
