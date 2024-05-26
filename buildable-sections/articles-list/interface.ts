import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ICustomButton } from '@/components/button/interface';
import { IArticleCard } from '@/components/cards/article/interface';

export interface IArticlesListSection {
  /** The content of the section */
  textContent?: ISanityPortableText;
  /** The articles to display */
  articles?: IArticleCard[];
  /** The optional CTA button of the section. */
  ctaLink?: ICustomButton;
}
