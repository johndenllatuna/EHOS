import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

type ResetStep = 'request' | 'verify' | 'success';

function liceoEmailValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim().toLowerCase();
  if (!value) return null;
  return value.endsWith('@liceo.edu.ph') ? null : { liceoDomain: true };
}

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reset-password.component.html',
})
export class ResetPasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);

  readonly step = signal<ResetStep>('request');
  readonly targetEmail = signal<string>('');
  readonly demoCode = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);

  readonly requestForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email, liceoEmailValidator]],
  });

  readonly verifyForm = this.fb.nonNullable.group({
    code: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
    newPassword: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]],
  });

  sendCode(): void {
    this.errorMessage.set(null);
    if (this.requestForm.invalid) {
      this.requestForm.markAllAsTouched();
      return;
    }

    const email = this.requestForm.getRawValue().email;
    const res = this.authService.sendVerificationCode(email);
    if (!res.ok) {
      this.errorMessage.set(res.error ?? 'Could not send verification code.');
      return;
    }

    this.targetEmail.set(email.trim().toLowerCase());
    this.demoCode.set(res.demoCode ?? '482910');
    this.step.set('verify');
  }

  resendCode(): void {
    const res = this.authService.sendVerificationCode(this.targetEmail());
    if (res.ok) {
      this.demoCode.set(res.demoCode ?? '482910');
      this.errorMessage.set(null);
    }
  }

  confirmReset(): void {
    this.errorMessage.set(null);
    if (this.verifyForm.invalid) {
      this.verifyForm.markAllAsTouched();
      return;
    }

    const { code, newPassword, confirmPassword } = this.verifyForm.getRawValue();
    if (newPassword !== confirmPassword) {
      this.errorMessage.set('New password and confirmation do not match.');
      return;
    }

    const res = this.authService.confirmPasswordReset({
      email: this.targetEmail(),
      code,
      newPassword,
    });

    if (!res.ok) {
      this.errorMessage.set(res.error ?? 'Verification failed.');
      return;
    }

    this.step.set('success');
  }
}
