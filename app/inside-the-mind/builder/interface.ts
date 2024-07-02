import { ISanityInsideTheMindArticleCard } from '@/backend/sanity/fragments/inside-the-mind-article/interface';
import { ISanityCommonPageProps } from '@/backend/sanity/fragments/root/page/interface';

export interface ISanityInsideTheMindPageQueryResponse
  extends ISanityCommonPageProps {
  articles?: ISanityInsideTheMindArticleCard<string>[];
}
