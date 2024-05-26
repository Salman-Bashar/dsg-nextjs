import { ILinkButton } from '@/components/button/interface';
import { ITextComponent } from '@/components/text-component/interface';
import { IImage } from '@/lib/types';

export interface ISolution {
  textComponent: Pick<ITextComponent, 'title' | 'description'>;
  link?: ILinkButton;
  image: IImage;
}

export interface ISolutionCard {
  activeIndex: number;
  cardIndex: number;
  solution: ISolution;
  isActive: boolean;
}
