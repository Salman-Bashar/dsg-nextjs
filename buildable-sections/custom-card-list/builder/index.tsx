import { CustomCardListSection } from '..';
import { ICustomCardListSection } from '../interface';
import { ISanityCustomListSection } from './interface';
import { generateImageUrl } from '@/backend/sanity/image-builder';
import { IImage } from '@/lib/types';
import { fallbackImage } from '@/lib/fallback-image';
import { SECONDARY_CARD_IMAGE_DIMENSIONS } from '@/components/cards/secondary/interface';

export function CustomCardListSectionBuilder({
  textContent,
  items,
}: ISanityCustomListSection) {
  const sectionProps: ICustomCardListSection = {
    textContent,
    items:
      items && items.length > 0
        ? items.map(({ image, title, description }) => {
            let generatedImage: IImage | undefined = undefined;
            if (image) {
              generatedImage = generateImageUrl({
                source: image,
                useCdn: false,
                height: SECONDARY_CARD_IMAGE_DIMENSIONS.height,
                width: SECONDARY_CARD_IMAGE_DIMENSIONS.width,
              });
            }

            return {
              title,
              description,
              image: generatedImage ? generatedImage : fallbackImage,
            };
          })
        : [],
  };

  return <CustomCardListSection {...sectionProps} />;
}
