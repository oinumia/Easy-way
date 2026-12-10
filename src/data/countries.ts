import { CountryCode } from '../components/FlagIcon';

export interface CountryItem {
  code: CountryCode;
  name: string;
  dialCode: string;
}

export const COUNTRIES: CountryItem[] = [
  { code: 'US', name: 'United States', dialCode: '+1' },
  { code: 'BD', name: 'Bangladesh', dialCode: '+880' },
  { code: 'GB', name: 'United Kingdom', dialCode: '+44' },
  { code: 'IN', name: 'India', dialCode: '+91' },
  { code: 'CA', name: 'Canada', dialCode: '+1' },
  { code: 'AE', name: 'United Arab Emirates', dialCode: '+971' },
  { code: 'SA', name: 'Saudi Arabia', dialCode: '+966' },
  { code: 'MY', name: 'Malaysia', dialCode: '+60' },
  { code: 'SG', name: 'Singapore', dialCode: '+65' },
  { code: 'DE', name: 'Germany', dialCode: '+49' },
];
