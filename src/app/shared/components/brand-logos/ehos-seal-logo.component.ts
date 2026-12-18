import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ehos-seal-logo',
  standalone: true,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="LDCU EHOS Seal"
    >
      <!-- Outer ring -->
      <circle cx="50" cy="50" r="46" fill="#FFFFFF" stroke="#15803D" stroke-width="4" />
      <circle cx="50" cy="50" r="40" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2" />
      <!-- Green & orange safety arc accent -->
      <path d="M50 8 A42 42 0 0 1 92 50" stroke="#16A34A" stroke-width="5" stroke-linecap="round" />
      <path d="M8 50 A42 42 0 0 1 50 8" stroke="#EA580C" stroke-width="4" stroke-linecap="round" />
      <!-- Stylized leaf / tree canopy -->
      <circle cx="38" cy="40" r="11" fill="#22C55E" />
      <circle cx="46" cy="34" r="9" fill="#16A34A" />
      <rect x="40" y="47" width="4" height="15" rx="1.5" fill="#78350F" />
      <!-- Stylized safety shield & water wave -->
      <path
        d="M52 33 H70 V49 C70 58 61 64 61 64 C61 64 52 58 52 49 Z"
        fill="#1D4ED8"
        stroke="#FFFFFF"
        stroke-width="1.5"
      />
      <path d="M61 39 V55 M56 47 H66" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" />
      <!-- Water wave base -->
      <path
        d="M24 67 Q37 61 50 67 T76 67"
        stroke="#0284C7"
        stroke-width="3.5"
        stroke-linecap="round"
        fill="none"
      />
      <path
        d="M29 74 Q40 69 50 74 T71 74"
        stroke="#0EA5E9"
        stroke-width="2.5"
        stroke-linecap="round"
        fill="none"
      />
      <!-- Bottom text -->
      <text
        x="50"
        y="86"
        text-anchor="middle"
        fill="#14532D"
        font-size="8"
        font-weight="800"
        letter-spacing="0.8"
      >
        LDCU EHOS
      </text>
    </svg>
  `,
})
export class EhosSealLogoComponent {
  readonly size = input<number>(56);
}
