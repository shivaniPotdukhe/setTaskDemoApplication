import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaksService } from '../tasks/tasks.service';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent {
@Input({required: true}) userId!: string; 
@Output() onCancledClicked = new EventEmitter();
enteredTitle = '';
enteredSummary = '';
enteredData = '';

private taskService = inject(TaksService);

  onCancel() {
    this.onCancledClicked.emit();
  }

  onSubmit() {
    this.taskService.addTasks({
      title: this.enteredTitle,
      summary: this.enteredSummary,
      date: this.enteredData
    }, this.userId);
    this.onCancledClicked.emit();
  }
}
