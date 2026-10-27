import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Todo } from '../model/todo';
import { TodoService } from '../service/todo.service';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-todo',
    templateUrl: './todo.component.html',
    styleUrls: ['./todo.component.css'],
    providers: [TodoService],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [FormsModule]
})
export class TodoComponent {

  readonly todoService = inject(TodoService);

  todo = {
    name: '',
    content: ''
  };

  addTodo() {
    if (!this.todo.name.trim() || !this.todo.content.trim()) {
      return;
    }

    this.todoService.addTodo(
      this.todo.name,
      this.todo.content
    );

    this.todo = { name: '', content: '' };
  }

  deleteTodo(todo: Todo) {
    this.todoService.deleteTodo(todo.id);
  }
}