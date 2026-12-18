import { Component, ElementRef, HostListener, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';
import { SIDEBAR_NAVIGATION } from '../core/config/navigation.config';
import { AuthService } from '../core/services/auth.service';
import { NotificationBellComponent } from '../shared/components/notification-bell/notification-bell.component';
import { ModalComponent } from '../shared/components/modal/modal.component';
import { SidebarIconComponent } from './sidebar-icon.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    FormsModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NotificationBellComponent,
    ModalComponent,
    SidebarIconComponent,
  ],
  templateUrl: './app-shell.component.html',
})
export class AppShellComponent {
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  readonly navSections = SIDEBAR_NAVIGATION;
  readonly currentUser = this.authService.currentUser;
  readonly sidebarDisplayName = this.authService.sidebarDisplayName;

  readonly mobileMenuOpen = signal(false);
  readonly userMenuOpen = signal(false);
  readonly profileModalOpen = signal(false);
  readonly settingsModalOpen = signal(false);

  // Profile edit form signals
  readonly editName = signal('');
  readonly editPhone = signal('');
  readonly editDepartment = signal('');

  // Settings preferences signals
  readonly reminderLeadDays = signal(14);
  readonly defaultElectricityRate = signal(12);
  readonly defaultWaterRate = signal(40);
  readonly emailAlertsEnabled = signal(true);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: this.router.url }
  );

  readonly pageTitle = computed(() => {
    const url = this.currentUrl().split('?')[0];
    for (const section of this.navSections) {
      const match = section.items.find((item) => url.startsWith(item.route));
      if (match) {
        return match.pageTitle;
      }
    }
    return 'DASHBOARD';
  });

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (this.userMenuOpen() && !target.closest('[data-user-menu-root]')) {
      this.userMenuOpen.set(false);
    }
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  toggleUserMenu(): void {
    this.userMenuOpen.update((v) => !v);
  }

  openProfileModal(): void {
    const user = this.currentUser();
    this.editName.set(user.name);
    this.editPhone.set(user.phone);
    this.editDepartment.set(user.department);
    this.userMenuOpen.set(false);
    this.profileModalOpen.set(true);
  }

  saveProfile(): void {
    this.authService.updateProfile({
      name: this.editName().trim() || this.currentUser().name,
      phone: this.editPhone().trim(),
      department: this.editDepartment().trim(),
    });
    this.profileModalOpen.set(false);
  }

  openSettingsModal(): void {
    this.userMenuOpen.set(false);
    this.settingsModalOpen.set(true);
  }

  saveSettings(): void {
    this.settingsModalOpen.set(false);
  }

  signOut(): void {
    this.userMenuOpen.set(false);
    this.authService.logout();
    void this.router.navigateByUrl('/login');
  }
}
