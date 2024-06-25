import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ICustomButton } from '@/components/button/interface';
import { IPrimaryCard } from '@/components/cards/primary/interface';
import { ITertiaryCard } from '@/components/cards/tertiary/interface';

const articleListSectionTypes = [
  'potpourri-article',
  'external-article',
] as const;

export type ArticleListSectionType = (typeof articleListSectionTypes)[number];

export interface IArticlesListSection {
  /** The type of the article */
  type: ArticleListSectionType;
  /** The content of the section */
  textContent?: ISanityPortableText;
  /** The potpourri articles to display */
  potpourriArticles?: IPrimaryCard[];
  /** The external articles to display */
  externalArticles?: ITertiaryCard[];
  /** The optional CTA button of the section. */
  ctaLink?: ICustomButton;
}
