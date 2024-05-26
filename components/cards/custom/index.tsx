import { CUSTOM_CARD_IMAGE_DIMENSIONS, ICustomCard } from './interface';
import Image from 'next/image';
import { Typography } from '@/components/typography';

/**
 * Custom Card component.
 *
 * @component
 * @param ICustomCard - Properties for configuring the custom card.
 * @returns JSX.Element - Rendered CustomCard component.
 */
export const CustomCard = ({ image, title, description }: ICustomCard) => {
  return (
    <article className="overflow-hidden rounded-b-16 rounded-t-8 border border-primary-light/15 bg-white transition-all duration-300 ease-in-out will-change-transform hover:translate-y-[-0.5rem]">
      <div
        className={
          'flex h-full flex-col items-center px-[0.5rem] py-[1.625rem]'
        }
      >
        <Image
          src={image.src}
          alt={image.alt || title}
          height={CUSTOM_CARD_IMAGE_DIMENSIONS.height}
          width={CUSTOM_CARD_IMAGE_DIMENSIONS.width}
          sizes={`(min-width: 768px) 50vw, (min-width: 1024px) 33vw, (min-width: 1400px) 25vw, 100vw`}
          className="object-contain"
        />

        <Typography
          size="s1"
          className="max-w-[7.5rem] pt-[1.25rem] text-center"
        >
          {title}
        </Typography>
        <Typography size="p1" className="line-clamp-3 pt-3 text-center">
          {description}
        </Typography>
      </div>

      <div className="h-[4px] w-full bg-gray-light/15" />
    </article>
  );
};
