import { extractSanityLink } from '@/lib/extract-sanity-link';
import { SolutionsListSection } from '..';
import { ISolutionsListSection } from '../interface';
import { ISanitySolutionsListSection } from './interface';
import { generateImageUrl } from '@/backend/sanity/image-builder';
import {
  ISecondaryCard,
  SECONDARY_CARD_IMAGE_DIMENSIONS,
} from '@/components/cards/secondary/interface';
import { fallbackImage } from '@/lib/fallback-image';
import {
  ISolutionItem,
  SOLUTION_ITEM_IMAGE_DIMENSION,
} from '../sub-components/solution/interface';
import { IImage } from '@/lib/types';
import Image from 'next/image';

export function SolutionsListSectionBuilder({
  textContent,
  solutions,
}: ISanitySolutionsListSection) {
  const sectionProps: ISolutionsListSection = {
    textContent,
    solutions:
      solutions && solutions.length > 0
        ? solutions.map(
            ({ mediaType, image, video, cardItems, ctaLink, textContent }) => {
              let generatedImage: IImage | undefined = undefined;
              let generatedPosterImage: IImage | undefined = undefined;

              if (mediaType == 'image' && image) {
                generatedImage = generateImageUrl({
                  source: image,
                  useCdn: false,
                  height: SOLUTION_ITEM_IMAGE_DIMENSION.height,
                  width: SOLUTION_ITEM_IMAGE_DIMENSION.width,
                });
              }

              if (mediaType == 'video' && video && video.posterImage) {
                generatedPosterImage = generateImageUrl({
                  source: video.posterImage,
                  useCdn: false,
                  height: SOLUTION_ITEM_IMAGE_DIMENSION.height,
                  width: SOLUTION_ITEM_IMAGE_DIMENSION.width,
                });
              }

              const extractedCtaLink = extractSanityLink(ctaLink);

              const posterImage = generatedPosterImage ? (
                <div>
                  <Image
                    src={generatedPosterImage.src}
                    alt={
                      generatedPosterImage.alt ||
                      'Solution Video Fallback Image'
                    }
                    blurDataURL={generatedPosterImage.lqip}
                    height={SOLUTION_ITEM_IMAGE_DIMENSION.height}
                    width={SOLUTION_ITEM_IMAGE_DIMENSION.width}
                    className="aspect-video"
                  />
                </div>
              ) : undefined;

              return {
                mediaType,
                image:
                  mediaType == 'image'
                    ? generatedImage
                      ? generatedImage
                      : fallbackImage
                    : undefined,
                video:
                  mediaType == 'video' && video && video.url
                    ? { url: video.url, posterImage: posterImage }
                    : undefined,
                textContent,
                ctaLink: extractedCtaLink && {
                  colorScheme: 'primary',
                  disabled: extractedCtaLink.disabled,
                  href: extractedCtaLink.href,
                  type: 'link',
                  children: extractedCtaLink.label,
                },
                cardItems:
                  cardItems && cardItems.length > 0
                    ? cardItems.map((customItem) => {
                        const generatedImage = generateImageUrl({
                          source: customItem.image,
                          useCdn: false,
                          height: SECONDARY_CARD_IMAGE_DIMENSIONS.height,
                          width: SECONDARY_CARD_IMAGE_DIMENSIONS.width,
                        });
                        return {
                          image: generatedImage
                            ? generatedImage
                            : fallbackImage,
                          title: customItem.title,
                          description: customItem.description,
                        } satisfies ISecondaryCard;
                      })
                    : [],
              } satisfies ISolutionItem;
            }
          )
        : [],
  };

  return <SolutionsListSection {...sectionProps} />;
}
