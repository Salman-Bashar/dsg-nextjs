import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ISanitySolutionCard } from '@/backend/sanity/fragments/solution/interface';

export interface ISanitySecondarySliderSection {
  _type: 'secondarySliderSection';
  textContent?: ISanityPortableText;
  items?: ISanitySolutionCard[];
}
