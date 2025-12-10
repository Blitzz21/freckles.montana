export enum DecorationType {
  ScreenPrinting = 'Screen Printing',
  Embroidery = 'Embroidery',
  Applique = 'Appliqué',
  PolarisDTG = 'Polaris DTG',
  LeatherPatches = 'Leather Patches',
  UVSiliconePatches = 'UV Silicone Patches',
  HeatTransfers = 'Heat Transfers',
  CustomHats = 'Custom Hats',
  Other = 'Other'
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  images: string[];
}

export interface NavItem {
  label: string;
  path: string;
}