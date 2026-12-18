export type NavIconName =
  | 'dashboard'
  | 'waste'
  | 'recyclables'
  | 'fire-safety'
  | 'water-fountain'
  | 'generator'
  | 'seminar'
  | 'drill'
  | 'reports'
  | 'permit'
  | 'water-quality'
  | 'utilities';

export interface NavItem {
  label: string;
  route: string;
  pageTitle: string;
  icon: NavIconName;
  badgeCount?: number;
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}
