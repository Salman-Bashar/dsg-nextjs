import { IArticleCard, ARTICLE_CARD_IMAGE_DIMENSIONS } from './interface';
import Image from 'next/image';
import { Typography } from '../../typography';
import Link from 'next/link';
import FALLBACK_IMAGE from '@/public/images/fallback-image.png';

/**
 * Article Card component.
 *
 * @component
 * @param IArticleCard - Properties for configuring the article card.
 * @returns JSX.Element - Rendered ArticleCard component.
 */
export const ArticleCard = ({ image, title, link }: IArticleCard) => {
  return (
    <Link {...link} aria-label={link.ariaLabel || title}>
      <article className="group h-full w-fit overflow-hidden rounded-20 border border-gray-light transition-all duration-300 ease-in-out hover:border-primary-light ">
        <Image
          src={image ? image.src : FALLBACK_IMAGE.src}
          alt={image && image.alt ? image.alt : title}
          height={ARTICLE_CARD_IMAGE_DIMENSIONS.height}
          width={ARTICLE_CARD_IMAGE_DIMENSIONS.width}
          sizes={`(min-width: 768px) 50vw, (min-width: 1024px) 33vw, (min-width: 1400px) 25vw, 100vw`}
          className="object-contain"
        />

        <Typography
          size="s1"
          className="line-clamp-3 h-full p-5 text-black transition-colors duration-300 ease-in-out group-hover:text-primary-light"
        >
          {title}
        </Typography>
      </article>
    </Link>
  );
};
