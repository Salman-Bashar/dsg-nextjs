import { generateImageUrl } from '@/backend/sanity/image-builder';
import { SecondarySliderSection } from '..';
import { ISecondarySliderSection } from '../interface';
import { ISanitySecondarySliderSection } from './interface';
import { SOLUTION_CARD_IMAGE_DIMENSIONS } from '@/components/cards/solution/interface';
import { extractSanityLink } from '@/lib/extract-sanity-link';
import { fallbackImage } from '@/lib/fallback-image';

export function SecondarySliderSectionBuilder({
  items,
  textContent,
}: ISanitySecondarySliderSection) {
  const sectionProps: ISecondarySliderSection = {
    textContent,
    solutions:
      items && items.length > 0
        ? items.map(({ title, description, image, ctaLink }) => {
            const generatedImage = generateImageUrl({
              source: image,
              useCdn: false,
              height: SOLUTION_CARD_IMAGE_DIMENSIONS.height,
              width: SOLUTION_CARD_IMAGE_DIMENSIONS.width,
            });
            const extractedCtaLink = extractSanityLink(ctaLink);

            return {
              textComponent: {
                title,
                description,
              },
              image: generatedImage ? generatedImage : fallbackImage,
              link: extractedCtaLink && {
                colorScheme: 'secondary',
                disabled: extractedCtaLink.disabled,
                href: extractedCtaLink.href,
                type: 'link',
                children: extractedCtaLink.label,
                target: extractedCtaLink.target,
              },
            };
          })
        : [],
  };

  return <SecondarySliderSection {...sectionProps} />;
}
