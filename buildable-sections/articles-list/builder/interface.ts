import { ISanityExternalArticleCard } from '@/backend/sanity/fragments/external-article/interface';
import { ISanityPotpourriArticleCard } from '@/backend/sanity/fragments/potpourri-article/interface';
import { ISanityLink } from '@/backend/sanity/fragments/root/link/interface';
import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ArticleListSectionType } from '../interface';

export interface ISanityArticlesListSection {
  _type: 'articlesListSection';
  textContent?: ISanityPortableText;
  ctaLink?: ISanityLink;
  type: ArticleListSectionType;
  potpourriArticles?: ISanityPotpourriArticleCard<string>[];
  externalArticles?: ISanityExternalArticleCard[];
}
