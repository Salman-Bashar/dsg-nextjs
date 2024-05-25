import type { IArticleCard } from './interface';
import Image from 'next/image';
import { Typography } from '../../typography';
import Link from 'next/link';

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
      <article className="group max-w-full overflow-hidden rounded-20 border border-gray-light transition-all duration-300 ease-in-out hover:border-primary-light lg:max-w-[16.5625rem]">
        <div className="relative aspect-auto h-full min-h-[152px] md:min-h-[226px]">
          <Image
            src={image.src}
            alt={image.alt || title}
            fill
            sizes={`(min-width: 768px) 50vw, (min-width: 1024px) 33vw, (min-width: 1400px) 25vw, 100vw`}
            loading="lazy"
            className="object-cover"
          />
        </div>
        <div className="p-5">
          <Typography
            size="s1"
            className="line-clamp-3 text-black transition-colors duration-300 ease-in-out group-hover:text-primary-light"
          >
            {title}
          </Typography>
        </div>
      </article>
    </Link>
  );
};
