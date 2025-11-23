import { Component, OnInit, DestroyRef, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { TaskService, Task } from '../../services/task.service';
import { AuthService, User } from '../../services/auth.service';
import { ExportService } from '../../services/export.service';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, DragDropModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  tasks = signal<Task[]>([]);
  currentUser = signal<User | null>(null);
  showNewTaskForm = signal(false);
  taskForm: FormGroup;
  isLoading = signal(false);
  selectedTask = signal<Task | null>(null);
  showTaskDetails = signal(false);
  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private taskService: TaskService,
    private authService: AuthService,
    private exportService: ExportService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required]],
      priority: ['medium', Validators.required],
      dueDate: ['', Validators.required],
      assignee: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.taskService.tasks$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((tasks: Task[]) => this.tasks.set(tasks));

    this.authService.currentUser$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((user: User | null) => this.currentUser.set(user));

    this.loadTasks();
  }

  loadTasks(): void {
    this.isLoading.set(true);
    this.taskService.getTasks().subscribe({
      next: (tasks: Task[]) => {
        this.tasks.set(tasks);
        this.isLoading.set(false);
      },
      error: (err: any) => {
        console.error('Error loading tasks', err);
        this.isLoading.set(false);
      },
    });
  }

  getTasksByStatus(status: 'todo' | 'in-progress' | 'done'): Task[] {
    return this.tasks().filter((task: Task) => task.status === status);
  }

  drop(event: CdkDragDrop<Task[]>, newStatus: 'todo' | 'in-progress' | 'done'): void {
    const task = event.item.data;

    if (task.status !== newStatus) {
      const updatedList = this.tasks().map((t) =>
        t.id === task.id ? { ...t, status: newStatus } : t
      );
      this.tasks.set(updatedList);

      this.taskService.updateTaskStatus(task.id, newStatus).subscribe({
        next: () => {
          console.log('Task status updated');
        },
        error: (err: any) => {
          console.error('Error updating task status', err);
          this.loadTasks();
        },
      });
    }
  }

  createTask(): void {
    if (this.taskForm.invalid) {
      return;
    }

    this.isLoading.set(true);
    this.taskService.createTask(this.taskForm.value).subscribe({
      next: () => {
        this.taskForm.reset({ priority: 'medium' });
        this.showNewTaskForm.set(false);
        this.isLoading.set(false);
      },
      error: (err: any) => {
        console.error('Error creating task', err);
        this.isLoading.set(false);
      },
    });
  }

  deleteTask(id: string): void {
    if (confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          console.log('Task deleted');
          this.showTaskDetails.set(false);
        },
        error: (err: any) => {
          console.error('Error deleting task', err);
        },
      });
    }
  }

  viewTaskDetails(task: Task): void {
    this.selectedTask.set(task);
    this.showTaskDetails.set(true);
  }

  closeTaskDetails(): void {
    this.showTaskDetails.set(false);
    this.selectedTask.set(null);
  }

  exportToPDF(): void {
    this.exportService.exportTasksToPDF(this.tasks());
  }

  exportToExcel(): void {
    this.exportService.exportTasksToExcel(this.tasks());
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  getPriorityColor(priority: string): string {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'todo':
        return 'Por Hacer';
      case 'in-progress':
        return 'En Progreso';
      case 'done':
        return 'Completado';
      default:
        return status;
    }
  }
}
