import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ICustomButton } from '@/components/button/interface';
import { ICustomCard } from '@/components/cards/custom/interface';
import { IImage } from '@/lib/types';

export interface ISolutionItem {
  image: IImage;
  ctaLink?: ICustomButton;
  textContent?: ISanityPortableText;
  cardItems?: ICustomCard[];
}

export const SOLUTION_ITEM_IMAGE_DIMENSION = {
  height: 1920,
  width: 720,
};
