import { Component, Input } from '@angular/core';
import { TaskComponent } from '../task/task.component';
import { dummyTasks } from '../dummy-tasks';
import { NewTaskComponent } from "../new-task/new-task.component";
import { TaskData } from '../task/task.model';
import { TaksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  @Input() userId!: string;
  @Input() userName!: string;
  isStartTask = false;
  
  constructor(private taskService: TaksService){}

  get selectedUserTask() {
    return this.taskService.getUserTasks(this.userId);
  }

  onStartAddingTask() {
    this.isStartTask= true;
  }

  onCancelingTask() {
    this.isStartTask= false;
  }

  onSubmitTask(taskData: TaskData) {
    // this.tasks.unshift({
    //   id: new Date().getTime().toString(),
    //   userId: this.userId,
    //   title: taskData.title,
    //   summary: taskData.summary,
    //   dueDate: taskData.date
    // });
    // this.isStartTask = false;
  }

}
