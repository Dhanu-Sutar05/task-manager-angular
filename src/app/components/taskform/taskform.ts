import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Task } from '../../models/task.model';

type FilterType = 'all' | 'completed' | 'pending';

@Component({
  selector: 'app-taskform',
  standalone: true,   // ✅ REQUIRED
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './taskform.html',
  styleUrls: ['./taskform.css'], 
})
export class TaskFormComponent {

  newTask = '';
  filter: FilterType = 'all';

  tasks: Task[] = [];

  addTask() {
    if (!this.newTask.trim()) return;

    this.tasks.unshift({
      id: Date.now(),
      title: this.newTask,
      completed: false
    });

    this.newTask = '';
  }

  toggleTask(task: Task) {
    task.completed = !task.completed;
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  setFilter(filter: FilterType) {
    this.filter = filter;
  }

  get filteredTasks() {
    if (this.filter === 'completed') {
      return this.tasks.filter(t => t.completed);
    }
    if (this.filter === 'pending') {
      return this.tasks.filter(t => !t.completed);
    }
    return this.tasks;
  }
}
