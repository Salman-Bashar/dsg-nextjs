import { getRelativeURL } from '@/lib/routes';
import { IHeader } from './interface';

export const headerProps: IHeader = {
  menuLinks: [
    {
      title: 'Home',
      href: getRelativeURL('homePage'),
      disabled: false,
    },
    {
      title: 'Potpourri',
      href: getRelativeURL('potpourriPage'),
      disabled: false,
    },
  ],
  cta: {
    label: 'Contact Us',
    href: '/',
    disabled: false,
  },
  variants: 'white',
};
