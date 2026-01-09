import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks: Task[] = [];
  private filter: 'all' | 'completed' | 'pending' = 'all';

  getTasks(): Task[] {
    if (this.filter === 'completed') {
      return this.tasks.filter(t => t.completed);
    }
    if (this.filter === 'pending') {
      return this.tasks.filter(t => !t.completed);
    }
    return this.tasks;
  }

  addTask(title: string, description: string) {
    this.tasks.push({
      id: Date.now(),
      title,
      completed: false
    });
  }

  toggleTask(id: number) {
    const task = this.tasks.find(t => t.id === id);
    if (task) task.completed = !task.completed;
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  setFilter(filter: 'all' | 'completed' | 'pending') {
    this.filter = filter;
  }
}
