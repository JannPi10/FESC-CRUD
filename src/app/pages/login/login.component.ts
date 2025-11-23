import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = signal(false);
  errorMessage = signal('');
  isRegisterMode = signal(false);

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      name: [''],
    });
  }

  toggleMode(): void {
    this.isRegisterMode.update((val: boolean) => !val);
    this.errorMessage.set('');
    this.loginForm.reset();

    if (this.isRegisterMode()) {
      this.loginForm.get('name')?.setValidators([Validators.required]);
      this.loginForm.get('name')?.updateValueAndValidity();
    } else {
      this.loginForm.get('name')?.clearValidators();
      this.loginForm.get('name')?.updateValueAndValidity();
    }
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.errorMessage.set('Por favor completa todos los campos correctamente');
      return;
    }

    this.isLoading.set(true);
    const { email, password, name } = this.loginForm.value;

    if (this.isRegisterMode()) {
      this.authService
        .register({ email, password, name })
        .pipe(finalize(() => this.isLoading.set(false)))
        .subscribe({
          next: () => {
            this.router.navigate(['/dashboard']);
          },
          error: (err: any) => {
            this.errorMessage.set(err.error?.message || 'Error en el registro');
          },
        });
    } else {
      this.authService
        .login({ email, password })
        .pipe(finalize(() => this.isLoading.set(false)))
        .subscribe({
          next: () => {
            this.router.navigate(['/dashboard']);
          },
          error: (err: any) => {
            this.errorMessage.set(err.error?.message || 'Credenciales inválidas');
          },
        });
    }
  }
}
