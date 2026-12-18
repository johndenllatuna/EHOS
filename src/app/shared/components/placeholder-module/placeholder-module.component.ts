import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

export interface PlaceholderRouteData {
  moduleTitle: string;
  sectionLabel: string;
  description: string;
  batchLabel: string;
  plannedFeatures: string[];
}

@Component({
  selector: 'app-placeholder-module',
  standalone: true,
  template: `
    <div class="space-y-6">
      <p class="text-sm text-neutral-500">{{ data().description }}</p>
    </div>
  `,
})
export class PlaceholderModuleComponent {
  private readonly route = inject(ActivatedRoute);

  private readonly routeDataSignal = toSignal(
    this.route.data.pipe(
      map(
        (d) =>
          ({
            moduleTitle: d['moduleTitle'] ?? 'EHOS Module',
            sectionLabel: d['sectionLabel'] ?? 'SYSTEM MODULE',
            description: d['description'] ?? 'LDCU EHOS monitoring module.',
            batchLabel: d['batchLabel'] ?? 'Scheduled for Phase 2',
            plannedFeatures: (d['plannedFeatures'] as string[]) ?? [],
          }) satisfies PlaceholderRouteData
      )
    ),
    {
      initialValue: {
        moduleTitle: 'EHOS Module',
        sectionLabel: 'SYSTEM MODULE',
        description: 'LDCU EHOS monitoring module.',
        batchLabel: 'Scheduled for Phase 2',
        plannedFeatures: [],
      },
    }
  );

  readonly data = computed(() => this.routeDataSignal());
}
