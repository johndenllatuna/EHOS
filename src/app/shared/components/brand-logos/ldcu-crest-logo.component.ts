import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ldcu-crest-logo',
  standalone: true,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Liceo de Cagayan University Crest"
    >
      <!-- Outer gold shield frame -->
      <path
        d="M22 14 H78 V52 C78 72 50 86 50 86 C50 86 22 72 22 52 Z"
        fill="#EAB308"
        stroke="#78350F"
        stroke-width="2.5"
      />
      <!-- Inner maroon shield -->
      <path
        d="M27 19 H73 V50 C73 67 50 79 50 79 C50 79 27 67 27 50 Z"
        fill="#7F1D1D"
        stroke="#FDE047"
        stroke-width="1.5"
      />
      <!-- Shield cross / emblem -->
      <line x1="50" y1="24" x2="50" y2="70" stroke="#FDE047" stroke-width="2.5" />
      <line x1="33" y1="43" x2="67" y2="43" stroke="#FDE047" stroke-width="2.5" />
      <!-- Open book / flame motif -->
      <path
        d="M36 33 Q43 30 50 34 Q57 30 64 33 V39 Q57 36 50 39 Q43 36 36 39 Z"
        fill="#FEF08A"
      />
      <circle cx="50" cy="54" r="6" fill="#FACC15" />
      <!-- Gold bottom ribbon -->
      <path
        d="M12 73 L28 77 L50 89 L72 77 L88 73 L83 82 L50 96 L17 82 Z"
        fill="#FACC15"
        stroke="#78350F"
        stroke-width="1.8"
      />
      <text
        x="50"
        y="91"
        text-anchor="middle"
        fill="#451A03"
        font-size="6.5"
        font-weight="700"
        font-family="serif"
      >
        MCMLV
      </text>
    </svg>
  `,
})
export class LdcuCrestLogoComponent {
  readonly size = input<number>(56);
}
