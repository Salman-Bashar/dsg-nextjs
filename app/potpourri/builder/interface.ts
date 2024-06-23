import { ISanityPotpourriArticleCard } from '@/backend/sanity/fragments/article/interface';
import { ISanityCommonPageProps } from '@/backend/sanity/fragments/root/page/interface';

export interface ISanityPotpouttinPageQueryResponse
  extends ISanityCommonPageProps {
  articles?: ISanityPotpourriArticleCard[];
}
