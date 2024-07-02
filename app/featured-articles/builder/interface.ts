import { ISanityFeaturedArticleCard } from '@/backend/sanity/fragments/featured-article/interface';
import { ISanityCommonPageProps } from '@/backend/sanity/fragments/root/page/interface';

export interface ISanityFeaturedArticlesListPageQueryResponse
  extends ISanityCommonPageProps {
  featuredArticles?: ISanityFeaturedArticleCard[];
}
