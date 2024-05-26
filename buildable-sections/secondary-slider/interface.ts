import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ISolution } from '@/components/cards/solution/interface';

export interface ISecondarySliderSection {
  textContent?: ISanityPortableText;
  solutions?: ISolution[];
}
