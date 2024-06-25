import { ISanityExternalArticleCard } from '@/backend/sanity/fragments/external-article/interface';
import { ISanityCommonPageProps } from '@/backend/sanity/fragments/root/page/interface';

export interface ISanityArticlesListPageQueryResponse
  extends ISanityCommonPageProps {
  externalArticles?: ISanityExternalArticleCard[];
}
