import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TodoService } from '../services/todo.service';
import { Task } from '../models/task.model';

@Component({
    selector: 'app-todo',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './todo.component.html',
    styleUrl: './todo.component.css'
})
export class TodoComponent {
    taskInput = new FormControl('');
    tasks: Task[] = [];

    constructor(private todoService: TodoService) {
        this.tasks = this.todoService.getTasks();
    }

    addTask() {
        const title = this.taskInput.value;
        if (title && title.trim()) {
            this.todoService.addTask(title.trim());
            this.taskInput.setValue('');
            this.tasks = this.todoService.getTasks();
        }
    }

    toggleComplete(id: number, completed: boolean) {
        this.todoService.updateTask(id, completed);
        this.tasks = this.todoService.getTasks();
    }

    deleteTask(id: number) {
        this.todoService.deleteTask(id);
        this.tasks = this.todoService.getTasks();
    }
}
