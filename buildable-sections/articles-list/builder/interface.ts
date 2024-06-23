import { ISanityPotpourriArticleCard } from '@/backend/sanity/fragments/article/interface';
import { ISanityLink } from '@/backend/sanity/fragments/root/link/interface';
import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';

export interface ISanityArticlesListSection {
  _type: 'articlesListSection';
  textContent?: ISanityPortableText;
  ctaLink?: ISanityLink;
  articles?: ISanityPotpourriArticleCard[];
}
