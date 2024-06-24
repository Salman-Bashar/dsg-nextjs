import { ISanityPortableText } from '@/backend/sanity/fragments/root/portable-text/interface';
import { ISecondaryCard } from '@/components/cards/secondary/interface';

export interface ICustomCardListSection {
  /** The content of the section */
  textContent?: ISanityPortableText;
  /** The items to display */
  items?: ISecondaryCard[];
}
