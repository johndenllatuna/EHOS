import { Injectable, computed, signal } from '@angular/core';
import {
  LoginCredentials,
  PasswordResetConfirm,
  UserProfile,
} from '../models/auth.model';

const DEFAULT_USER: UserProfile = {
  id: 'usr-pco-001',
  name: 'A. Reyes',
  initials: 'A',
  email: 'pco@liceo.edu.ph',
  role: 'Pollution Control Officer',
  department: 'Office of Environmental Health & Occupational Safety',
  phone: '+63 (88) 858-4093 loc. 214',
};

const STORAGE_KEY = 'ldcu_ehos_session';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly _currentUser = signal<UserProfile>(this.loadStoredUser());
  private readonly _isAuthenticated = signal<boolean>(this.loadStoredAuthState());
  private readonly _resetTargetEmail = signal<string | null>(null);

  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = this._isAuthenticated.asReadonly();
  readonly resetTargetEmail = this._resetTargetEmail.asReadonly();

  /** Display short name shown in the sidebar footer card (e.g., "A.") */
  readonly sidebarDisplayName = computed(() => {
    const user = this._currentUser();
    const first = user.name.trim().split(/\s+/)[0] ?? 'A.';
    return first.endsWith('.') ? first : `${first.charAt(0)}.`;
  });

  /**
   * Authenticates an LDCU EHOS personnel account.
   * Structured for direct replacement with HttpClient POST /api/auth/login.
   */
  login(credentials: LoginCredentials): { ok: boolean; error?: string } {
    const email = credentials.email.trim().toLowerCase();
    const password = credentials.password;

    if (!email.endsWith('@liceo.edu.ph')) {
      return {
        ok: false,
        error: 'Please use your authorized @liceo.edu.ph institutional email.',
      };
    }

    if (!password || password.length < 4) {
      return {
        ok: false,
        error: 'Please enter a valid password.',
      };
    }

    const derivedInitial = email.charAt(0).toUpperCase() || 'A';
    const localPart = email.split('@')[0];
    const formattedName =
      localPart === 'pco'
        ? DEFAULT_USER.name
        : `${derivedInitial}. ${localPart.charAt(0).toUpperCase()}${localPart.slice(1)}`;

    const user: UserProfile = {
      ...DEFAULT_USER,
      email,
      initials: derivedInitial,
      name: formattedName,
    };

    this._currentUser.set(user);
    this._isAuthenticated.set(true);
    this.persistSession(user, true);

    return { ok: true };
  }

  /**
   * Requests a 6-digit verification code for password recovery.
   * Structured for POST /api/auth/reset-password/request.
   */
  sendVerificationCode(emailInput: string): { ok: boolean; error?: string; demoCode?: string } {
    const email = emailInput.trim().toLowerCase();
    if (!email || !email.includes('@')) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (!email.endsWith('@liceo.edu.ph')) {
      return {
        ok: false,
        error: 'Only @liceo.edu.ph institutional emails can request password resets.',
      };
    }

    this._resetTargetEmail.set(email);
    return { ok: true, demoCode: '482910' };
  }

  /**
   * Confirms the verification code and updates the password.
   * Structured for POST /api/auth/reset-password/confirm.
   */
  confirmPasswordReset(payload: PasswordResetConfirm): { ok: boolean; error?: string } {
    if (!payload.code || payload.code.trim().length !== 6) {
      return { ok: false, error: 'Enter the 6-digit verification code sent to your email.' };
    }
    if (!payload.newPassword || payload.newPassword.length < 6) {
      return { ok: false, error: 'New password must be at least 6 characters.' };
    }
    this._resetTargetEmail.set(null);
    return { ok: true };
  }

  updateProfile(patch: Partial<Pick<UserProfile, 'name' | 'phone' | 'department'>>): void {
    const updated: UserProfile = {
      ...this._currentUser(),
      ...patch,
      initials: (patch.name ?? this._currentUser().name).trim().charAt(0).toUpperCase() || 'A',
    };
    this._currentUser.set(updated);
    this.persistSession(updated, this._isAuthenticated());
  }

  logout(): void {
    this._isAuthenticated.set(false);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ authenticated: false, user: DEFAULT_USER }));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  private loadStoredUser(): UserProfile {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { user?: UserProfile };
        if (parsed.user?.email) {
          return parsed.user;
        }
      }
    } catch {
      // Ignore parse errors
    }
    return DEFAULT_USER;
  }

  private loadStoredAuthState(): boolean {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { authenticated?: boolean };
        return Boolean(parsed.authenticated);
      }
    } catch {
      // Ignore parse errors
    }
    return false;
  }

  private persistSession(user: UserProfile, authenticated: boolean): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, authenticated }));
    } catch {
      // Ignore storage errors
    }
  }
}
