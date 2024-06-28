import { ICustomLink } from '@/components/custom-link/interface';

const headerVariants = ['transparent', 'white'] as const;
export type HeaderVariants = (typeof headerVariants)[number];

export interface IHeader {
  menuLinks?: ICustomLink[];
  cta?: ICustomLink;
  variants?: HeaderVariants;
}
