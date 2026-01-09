import { Component } from '@angular/core';
import { TaskService } from '../../services/task';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-tasklist',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './tasklist.html',
  styleUrl: './tasklist.css',
})
export class Tasklist {
   constructor(public taskService: TaskService) {}
}
