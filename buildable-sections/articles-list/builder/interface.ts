import { ISanityLink } from '@/backend/sanity/fragments/root/link/interface';
import { ISanityImage } from '@/backend/sanity/fragments/root/media/image/interface';
import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';

export interface ISanityArticle {
  image: ISanityImage;
  title: string;
  slug: string;
}

export interface ISanityArticlesListSection {
  _type: 'articlesListSection';
  textContent?: ISanityPortableText;
  ctaLink?: ISanityLink;
  articles?: ISanityArticle[];
}
