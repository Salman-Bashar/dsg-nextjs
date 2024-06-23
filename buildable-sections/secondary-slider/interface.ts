import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ICardContent } from './secondary-slider-card/interface';
import { ICustomLink } from '@/components/custom-link/interface';

export interface ISecondarySliderSection {
  textContent?: ISanityPortableText;
  items?: ICardContent[];
  ctaLink?: ICustomLink;
}
