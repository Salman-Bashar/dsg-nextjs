import { ICustomLink } from '@/components/custom-link/interface';

const headerVariants = ['transparent', 'white'] as const;
export type HeaderVariants = (typeof headerVariants)[number];

export interface ISubMenu {
  title: string;
  items?: ICustomLink[];
  clickHandler?: () => void;
}

export interface IHeader {
  menuLinks?: (ICustomLink | ISubMenu)[];
  cta?: ICustomLink;
  variants?: HeaderVariants;
}
