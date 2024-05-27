import { IImage } from '@/lib/types';

export interface ICustomCard {
  image: IImage;
  title: string;
  description?: string;
}

export const CUSTOM_CARD_IMAGE_DIMENSIONS = {
  height: 86,
  width: 80,
};
