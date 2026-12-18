import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'reset-password',
    loadComponent: () =>
      import('./features/auth/reset-password/reset-password.component').then(
        (m) => m.ResetPasswordComponent
      ),
  },
  {
    path: '',
    loadComponent: () =>
      import('./layout/app-shell.component').then((m) => m.AppShellComponent),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'utilities',
        loadComponent: () =>
          import('./features/utilities/utilities.component').then((m) => m.UtilitiesComponent),
      },
      // WASTE & RECOVERY
      {
        path: 'waste-generation',
        loadComponent: () =>
          import('./shared/components/placeholder-module/placeholder-module.component').then(
            (m) => m.PlaceholderModuleComponent
          ),
        data: {
          moduleTitle: 'Waste Generation',
          sectionLabel: 'WASTE & RECOVERY',
          description: 'Solid, hazardous, and biodegradable campus waste generation logs.',
          batchLabel: 'Phase 2 · Batch 1',
          plannedFeatures: [
            'Solid, biodegradable & hazardous waste log table',
            'Encode daily/monthly waste weighing modal',
            'Category segregation breakdown & trend chart',
            'Waste generation linear regression forecast',
            'DENR hazardous waste manifest reference tags',
          ],
        },
      },
      {
        path: 'recyclables-revenue',
        loadComponent: () =>
          import('./shared/components/placeholder-module/placeholder-module.component').then(
            (m) => m.PlaceholderModuleComponent
          ),
        data: {
          moduleTitle: 'Recyclables & Revenue',
          sectionLabel: 'WASTE & RECOVERY',
          description: 'Cartons, PET bottles, scrap quantities, and material recovery income.',
          batchLabel: 'Phase 2 · Batch 1',
          plannedFeatures: [
            'Material recovery log (cartons, PET bottles, scrap)',
            'Recovery income & buyer transaction records',
            'Diversion rate KPI summary cards',
            'Encode recyclables batch modal form',
          ],
        },
      },
      // SAFETY & MAINTENANCE
      {
        path: 'fire-safety',
        loadComponent: () =>
          import('./shared/components/placeholder-module/placeholder-module.component').then(
            (m) => m.PlaceholderModuleComponent
          ),
        data: {
          moduleTitle: 'Fire Safety Equipment',
          sectionLabel: 'SAFETY & MAINTENANCE',
          description: 'Fire extinguisher registry, inspection status, and QR code detail lookup.',
          batchLabel: 'Phase 2 · Batch 2',
          plannedFeatures: [
            'Campus-wide fire extinguisher registry by building & floor',
            'QR code lookup & inspection status drawer',
            'Hydrostatic test & refill expiry alerts',
            'Log monthly inspection modal form',
          ],
        },
      },
      {
        path: 'water-fountains',
        loadComponent: () =>
          import('./shared/components/placeholder-module/placeholder-module.component').then(
            (m) => m.PlaceholderModuleComponent
          ),
        data: {
          moduleTitle: 'Water Fountain Maintenance',
          sectionLabel: 'SAFETY & MAINTENANCE',
          description:
            'Servicing schedule: cleaning, pump/motor, filter replacement, plumbing, and electrical checks.',
          batchLabel: 'Phase 2 · Batch 2',
          plannedFeatures: [
            'Drinking fountain inventory across campus buildings',
            '5-point servicing checklist (cleaning, pump/motor, filter, plumbing, electrical)',
            'Filter replacement due badges & technician logs',
            'Schedule & encode maintenance service modal',
          ],
        },
      },
      {
        path: 'generators',
        loadComponent: () =>
          import('./shared/components/placeholder-module/placeholder-module.component').then(
            (m) => m.PlaceholderModuleComponent
          ),
        data: {
          moduleTitle: 'Generator Maintenance',
          sectionLabel: 'SAFETY & MAINTENANCE',
          description:
            'Routine/monthly/operating-hour maintenance, deficiencies, corrective actions, and verification.',
          batchLabel: 'Phase 2 · Batch 2',
          plannedFeatures: [
            'Standby generator set registry & operating-hour logs',
            'Deficiencies & corrective action tracking',
            'PCO verification sign-off workflow',
            'Encode maintenance inspection modal',
          ],
        },
      },
      // COMPLIANCE & REPORTS
      {
        path: 'annual-seminars',
        loadComponent: () =>
          import('./shared/components/placeholder-module/placeholder-module.component').then(
            (m) => m.PlaceholderModuleComponent
          ),
        data: {
          moduleTitle: 'Annual Seminars',
          sectionLabel: 'COMPLIANCE & REPORTS',
          description: 'EHOS training seminar schedules, attendance tracking, and completion status.',
          batchLabel: 'Phase 3 · Batch 3',
          plannedFeatures: [
            'Annual safety & environmental seminar calendar',
            'Departmental attendance & participant counts',
            'Completion status badges & certificate logs',
            'Schedule new seminar modal',
          ],
        },
      },
      {
        path: 'drills',
        loadComponent: () =>
          import('./shared/components/placeholder-module/placeholder-module.component').then(
            (m) => m.PlaceholderModuleComponent
          ),
        data: {
          moduleTitle: 'Earthquake & Fire Drills',
          sectionLabel: 'COMPLIANCE & REPORTS',
          description: 'Campus earthquake and fire drill scheduling, evacuation timing, and logs.',
          batchLabel: 'Phase 3 · Batch 3',
          plannedFeatures: [
            'NSED & campus fire drill schedule registry',
            'Evacuation duration & headcount evaluation logs',
            'Post-drill observations & action items',
            'Encode drill completion report modal',
          ],
        },
      },
      {
        path: 'smr-cmr-reports',
        loadComponent: () =>
          import('./shared/components/placeholder-module/placeholder-module.component').then(
            (m) => m.PlaceholderModuleComponent
          ),
        data: {
          moduleTitle: 'SMR/CMR Reports',
          sectionLabel: 'COMPLIANCE & REPORTS',
          description:
            'DENR Self-Monitoring Report (SMR) & Compliance Monitoring Report (CMR) consolidation and export preview.',
          batchLabel: 'Phase 3 · Batch 3',
          plannedFeatures: [
            'Quarterly SMR & semi-annual CMR consolidation queue',
            'Printable report export preview',
            'Cross-module data pull (utilities, waste, water, permits)',
            'EMB submission tracking status',
          ],
        },
      },
      {
        path: 'permits',
        loadComponent: () =>
          import('./shared/components/placeholder-module/placeholder-module.component').then(
            (m) => m.PlaceholderModuleComponent
          ),
        data: {
          moduleTitle: 'Permit Monitoring',
          sectionLabel: 'COMPLIANCE & REPORTS',
          description:
            'Environmental permits, validity periods, expiry alerts, and responsible personnel.',
          batchLabel: 'Phase 3 · Batch 3',
          plannedFeatures: [
            'ECC, PTO, Discharge Permit & PCO Accreditation registry',
            'Validity countdown & automated expiry alerts',
            'Responsible personnel assignment',
            'Add/renew environmental permit modal',
          ],
        },
      },
      // WATER & UTILITIES
      {
        path: 'water-quality',
        loadComponent: () =>
          import('./shared/components/placeholder-module/placeholder-module.component').then(
            (m) => m.PlaceholderModuleComponent
          ),
        data: {
          moduleTitle: 'Water Quality Testing',
          sectionLabel: 'WATER & UTILITIES',
          description:
            'Potability testing schedules and lab results: total coliform, fecal coliform, E. coli, and HPC.',
          batchLabel: 'Phase 3 · Batch 3',
          plannedFeatures: [
            'Sampling point schedules across campus stations',
            'Microbiological lab results (Total Coliform, Fecal Coliform, E. coli, HPC)',
            'PNSDW pass/fail compliance status badges',
            'Encode laboratory test result modal',
          ],
        },
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
