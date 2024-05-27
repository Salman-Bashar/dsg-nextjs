import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ICustomCard } from '@/components/cards/custom/interface';

export interface ICustomCardListSection {
  /** The content of the section */
  textContent?: ISanityPortableText;
  /** The items to display */
  items?: ICustomCard[];
}
