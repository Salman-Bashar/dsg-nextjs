import { ISanityImage } from '../root/media/image/interface';

export interface ISanityInsideTheMindArticleCard<T> {
  slug: string;
  title: string;
  image: ISanityImage;
  description: T;
}
