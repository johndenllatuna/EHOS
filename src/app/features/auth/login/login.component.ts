import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

function liceoEmailValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim().toLowerCase();
  if (!value) return null;
  return value.endsWith('@liceo.edu.ph') ? null : { liceoDomain: true };
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly showPassword = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email, liceoEmailValidator]],
    password: ['', [Validators.required, Validators.minLength(4)]],
  });

  togglePasswordVisibility(): void {
    this.showPassword.update((v) => !v);
  }

  fillDemoCredentials(): void {
    this.loginForm.setValue({
      email: 'pco@liceo.edu.ph',
      password: 'ehos-demo-2026',
    });
    this.errorMessage.set(null);
  }

  onSubmit(): void {
    this.errorMessage.set(null);

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const result = this.authService.login(this.loginForm.getRawValue());
    if (!result.ok) {
      this.errorMessage.set(result.error ?? 'Invalid credentials.');
      return;
    }

    void this.router.navigateByUrl('/dashboard');
  }
}
