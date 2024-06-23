import { ICustomLink } from '@/components/custom-link/interface';
import { IImage } from '@/lib/types';

export interface IArticleCard {
  image?: IImage;
  title: string;
  link: ICustomLink;
  authorInfo: string;
}

export const ARTICLE_CARD_IMAGE_DIMENSIONS = {
  height: 227,
  width: 367,
};
