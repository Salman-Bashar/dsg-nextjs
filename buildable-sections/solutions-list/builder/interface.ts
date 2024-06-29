import { ISanityLink } from '@/backend/sanity/fragments/root/link/interface';
import { ISanityImage } from '@/backend/sanity/fragments/root/media/image/interface';
import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ISanityCustomInfoCard } from '@/buildable-sections/custom-card-list/builder/interface';

export interface ISanitySolutionItem {
  image: ISanityImage;
  ctaLink?: ISanityLink;
  textContent?: ISanityPortableText;
  cardItems?: ISanityCustomInfoCard[];
}

export interface ISanitySolutionsListSection {
  _type: 'solutionsListSection';
  textContent?: ISanityPortableText;
  solutions?: ISanitySolutionItem[];
}
