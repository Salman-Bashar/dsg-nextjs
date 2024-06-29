import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ICustomButton } from '@/components/button/interface';
import { ISecondaryCard } from '@/components/cards/secondary/interface';
import { IImage } from '@/lib/types';

export interface ISolutionItem {
  image: IImage;
  ctaLink?: ICustomButton;
  textContent?: ISanityPortableText;
  cardItems?: ISecondaryCard[];
}

export const SOLUTION_ITEM_IMAGE_DIMENSION = {
  height: 613,
  width: 1144,
};
