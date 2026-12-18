import { NavSection } from '../models/navigation.model';

export const SIDEBAR_NAVIGATION: NavSection[] = [
  {
    items: [
      {
        label: 'Dashboard',
        route: '/dashboard',
        pageTitle: 'DASHBOARD',
        icon: 'dashboard',
      },
    ],
  },
  {
    title: 'WASTE & RECOVERY',
    items: [
      {
        label: 'Waste Generation',
        route: '/waste-generation',
        pageTitle: 'WASTE GENERATION',
        icon: 'waste',
      },
      {
        label: 'Recyclables & Revenue',
        route: '/recyclables-revenue',
        pageTitle: 'RECYCLABLES & REVENUE',
        icon: 'recyclables',
      },
    ],
  },
  {
    title: 'SAFETY & MAINTENANCE',
    items: [
      {
        label: 'Fire Safety Equipment',
        route: '/fire-safety',
        pageTitle: 'FIRE SAFETY EQUIPMENT',
        icon: 'fire-safety',
      },
      {
        label: 'Water Fountain Maintenance',
        route: '/water-fountains',
        pageTitle: 'WATER FOUNTAIN MAINTENANCE',
        icon: 'water-fountain',
      },
      {
        label: 'Generator Maintenance',
        route: '/generators',
        pageTitle: 'GENERATOR MAINTENANCE',
        icon: 'generator',
      },
    ],
  },
  {
    title: 'COMPLIANCE & REPORTS',
    items: [
      {
        label: 'Annual Seminars',
        route: '/annual-seminars',
        pageTitle: 'ANNUAL SEMINARS',
        icon: 'seminar',
      },
      {
        label: 'Earthquake & Fire Drills',
        route: '/drills',
        pageTitle: 'EARTHQUAKE & FIRE DRILLS',
        icon: 'drill',
      },
      {
        label: 'SMR/CMR Reports',
        route: '/smr-cmr-reports',
        pageTitle: 'SMR/CMR REPORTS',
        icon: 'reports',
      },
      {
        label: 'Permit Monitoring',
        route: '/permits',
        pageTitle: 'PERMIT MONITORING',
        icon: 'permit',
      },
    ],
  },
  {
    title: 'WATER & UTILITIES',
    items: [
      {
        label: 'Water Quality Testing',
        route: '/water-quality',
        pageTitle: 'WATER QUALITY TESTING',
        icon: 'water-quality',
      },
      {
        label: 'Utilities Monitoring',
        route: '/utilities',
        pageTitle: 'UTILITIES MONITORING',
        icon: 'utilities',
      },
    ],
  },
];
