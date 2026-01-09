import { Routes } from '@angular/router';
import { TaskFormComponent } from './components/taskform/taskform';

export const routes: Routes = [
 
  {
    path: 'task-form',
    component: TaskFormComponent
  },
  {
    path: '',
    redirectTo: 'task-list',
    pathMatch: 'full'
  }
];
