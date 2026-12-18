import { Component, input } from '@angular/core';
import { NavIconName } from '../core/models/navigation.model';

@Component({
  selector: 'app-sidebar-icon',
  standalone: true,
  template: `
    @switch (name()) {
      @case ('dashboard') {
        <svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
          <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
        </svg>
      }
      @case ('waste') {
        <svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
        </svg>
      }
      @case ('recyclables') {
        <svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M7 19H4.8a1.8 1.8 0 01-1.56-2.7l2.5-4.33M11 4.2l1.8-3.1a1.8 1.8 0 013.12 0L18.5 5.5M17 19h2.2a1.8 1.8 0 001.56-2.7l-1.8-3.1" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M8.5 9.5L7 6l-3.5 1.5M19.5 11.5L18.5 8l-3.5 1M11 19l-2 2 2 2" />
        </svg>
      }
      @case ('fire-safety') {
        <svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 8h6a2 2 0 012 2v9a2 2 0 01-2 2H9a2 2 0 01-2-2v-9a2 2 0 012-2z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 8V4m0 0h4m-4 0L8 6m9 1l2-1" />
          <path stroke-linecap="round" d="M10 13h4" />
        </svg>
      }
      @case ('water-fountain') {
        <svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 12h11a3 3 0 013 3v1M9 12V8h5M7 8h4M18 19.5a1.5 1.5 0 01-3 0c0-1 1.5-2.5 1.5-2.5s1.5 1.5 1.5 2.5z" />
        </svg>
      }
      @case ('generator') {
        <svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <rect x="3" y="7" width="18" height="12" rx="2" />
          <path stroke-linecap="round" d="M7 7V5M17 7V5M7 13h4M15 11v4M13 13h4" />
        </svg>
      }
      @case ('seminar') {
        <svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <circle cx="8" cy="10" r="1.5" />
          <circle cx="16" cy="10" r="1.5" />
          <path stroke-linecap="round" d="M6 20c0-1.5 1.5-2.5 3-2.5s3 1 3 2.5M12 20c0-1.5 1.5-2.5 3-2.5s3 1 3 2.5" />
        </svg>
      }
      @case ('drill') {
        <svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
      }
      @case ('reports') {
        <svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M14 3v5h5M12 12v3l2 1" />
        </svg>
      }
      @case ('permit') {
        <svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M14 3v5h5M9 13h6M9 17h4" />
        </svg>
      }
      @case ('water-quality') {
        <svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 3s6 6.2 6 10.5a6 6 0 11-12 0C6 9.2 12 3 12 3z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M9.5 14l1.8 1.8 3.2-3.3" />
        </svg>
      }
      @case ('utilities') {
        <svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 22v-5M9 8V3M15 8V3M7 8h10v4a5 5 0 01-10 0V8z" />
        </svg>
      }
    }
  `,
})
export class SidebarIconComponent {
  readonly name = input.required<NavIconName>();
}
