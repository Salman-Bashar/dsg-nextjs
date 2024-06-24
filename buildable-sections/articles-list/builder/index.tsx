import { extractSanityLink } from '@/lib/extract-sanity-link';
import { ArticlesListSection } from '..';
import { IArticlesListSection } from '../interface';
import { ISanityArticlesListSection } from './interface';
import { generateImageUrl } from '@/backend/sanity/image-builder';
import { IImage } from '@/lib/types';
import {
  IPrimaryCard,
  PRIMARY_CARD_IMAGE_DIMENSIONS,
} from '@/components/cards/primary/interface';
import { getRelativeURL } from '@/lib/routes';
import { fallbackImage } from '@/lib/fallback-image';

export function ArticlesListSectionBuilder({
  textContent,
  ctaLink,
  articles,
}: ISanityArticlesListSection) {
  const extractedCtaLink = extractSanityLink(ctaLink);
  const sectionProps: IArticlesListSection = {
    textContent,
    ctaLink: extractedCtaLink && {
      type: 'link',
      colorScheme: 'primary',
      children: extractedCtaLink.label,
      target: '_self',
      disabled: extractedCtaLink.disabled,
      href: extractedCtaLink.href,
    },
    articles:
      articles && articles.length > 0
        ? articles.map(({ image, title, description, slug }) => {
            let generatedImage: IImage | undefined = undefined;
            if (image) {
              generatedImage = generateImageUrl({
                source: image,
                useCdn: false,
                height: PRIMARY_CARD_IMAGE_DIMENSIONS.height,
                width: PRIMARY_CARD_IMAGE_DIMENSIONS.width,
              });
            }

            return {
              title,
              description,
              link: {
                href: getRelativeURL('potpourriArticle', slug),
                disabled: false,
              },
              image: generatedImage ? generatedImage : fallbackImage,
            } satisfies IPrimaryCard;
          })
        : [],
  };

  return <ArticlesListSection {...sectionProps} />;
}
