import { ISanityLink } from '@/backend/sanity/fragments/root/link/interface';
import { ISanityImage } from '@/backend/sanity/fragments/root/media/image/interface';
import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ISanityCustomCard } from '@/buildable-sections/custom-card-list/builder/interface';

export interface ISanitySolutionItem {
  image: ISanityImage;
  ctaLink?: ISanityLink;
  textContent?: ISanityPortableText;
  cardItems?: ISanityCustomCard[];
}

export interface ISanitySolutionsListSection {
  _type: 'solutionsListSection';
  textContent?: ISanityPortableText;
  solutions?: ISanitySolutionItem[];
}
