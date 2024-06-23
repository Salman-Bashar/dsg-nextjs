import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ISanityPotpourriArticleCard } from '@/backend/sanity/fragments/potpourri-article/interface';

export interface ISanitySecondarySliderSection {
  _type: 'secondarySliderSection';
  textContent?: ISanityPortableText;
  items?: ISanityPotpourriArticleCard<undefined>[];
}
