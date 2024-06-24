import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ICustomButton } from '@/components/button/interface';
import { IPrimaryCard } from '@/components/cards/primary/interface';

export interface IArticlesListSection {
  /** The content of the section */
  textContent?: ISanityPortableText;
  /** The articles to display */
  articles?: IPrimaryCard[];
  /** The optional CTA button of the section. */
  ctaLink?: ICustomButton;
}
