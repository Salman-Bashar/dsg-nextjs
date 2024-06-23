import { ISanityImage } from '../root/media/image/interface';

export interface ISanityPotpourriArticleCard {
  slug: string;
  title: string;
  authorInfo: string;
  image: ISanityImage;
}
