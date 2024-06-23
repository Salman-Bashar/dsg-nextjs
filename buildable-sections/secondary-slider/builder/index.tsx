import { generateImageUrl } from '@/backend/sanity/image-builder';
import { SecondarySliderSection } from '..';
import { ISecondarySliderSection } from '../interface';
import { ISanitySecondarySliderSection } from './interface';
import { SECONDARY_SLIDER_CARD_IMAGE_DIMENSIONS } from '@/buildable-sections/secondary-slider/secondary-slider-card/interface';
import { fallbackImage } from '@/lib/fallback-image';
import { getRelativeURL } from '@/lib/routes';

export function SecondarySliderSectionBuilder({
  items,
  textContent,
}: ISanitySecondarySliderSection) {
  const sectionProps: ISecondarySliderSection = {
    textContent,
    items:
      items && items.length > 0
        ? items.map(({ title, image, slug }) => {
            const generatedImage = generateImageUrl({
              source: image,
              useCdn: false,
              height: SECONDARY_SLIDER_CARD_IMAGE_DIMENSIONS.height,
              width: SECONDARY_SLIDER_CARD_IMAGE_DIMENSIONS.width,
            });

            return {
              title,
              image: generatedImage ? generatedImage : fallbackImage,
              link: {
                disabled: false,
                href: getRelativeURL('potpourriArticle', slug),
              },
            };
          })
        : [],
  };

  return <SecondarySliderSection {...sectionProps} />;
}
