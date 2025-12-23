import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
    providedIn: 'root'
})
export class TodoService {
    private tasks: Task[] = [];
    private storageKey = 'todoTasks';

    constructor() {
        this.loadTasks();
    }

    loadTasks() {
        const savedTasks = localStorage.getItem(this.storageKey);
        if (savedTasks) {
            this.tasks = JSON.parse(savedTasks);
        }
    }

    getTasks(): Task[] {
        return this.tasks;
    }

    addTask(title: string) {
        const newTask: Task = {
            id: Date.now(),
            title: title,
            completed: false
        };
        this.tasks.push(newTask);
        this.saveTasks();
    }

    updateTask(id: number, completed: boolean) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = completed;
            this.saveTasks();
        }
    }

    deleteTask(id: number) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
    }

    saveTasks() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
    }
}
