import { ISanityImage } from '@/backend/sanity/fragments/root/media/image/interface';
import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';

export interface ISanityCustomCard {
  image: ISanityImage;
  title: string;
  description: string;
}

export interface ISanityCustomListSection {
  _type: 'customListSection';
  textContent?: ISanityPortableText;
  items?: ISanityCustomCard[];
}
