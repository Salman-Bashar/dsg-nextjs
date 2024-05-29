import Image from 'next/image';
import { ISolutionItem, SOLUTION_ITEM_IMAGE_DIMENSION } from './interface';
import { CustomButton } from '@/components/button';
import { PortableTextComponent } from '@/components/portable-text';
import { CustomCard } from '@/components/cards/custom';

export const SolutionItem = ({
  image,
  cardItems,
  ctaLink,
  textContent,
}: ISolutionItem) => {
  return (
    <article className="flex flex-col justify-center gap-[1.25rem]">
      <div className="flex flex-col items-center justify-center gap-[1.875rem]">
        <Image
          src={image.src}
          alt={image.alt || 'Solution Image'}
          blurDataURL={image.lqip}
          height={SOLUTION_ITEM_IMAGE_DIMENSION.height}
          width={SOLUTION_ITEM_IMAGE_DIMENSION.width}
          className="object-contain"
        />

        {ctaLink && (
          <CustomButton {...ctaLink} className="max-w-fit self-center">
            {ctaLink.children}
          </CustomButton>
        )}

        {textContent && (
          <div className="px-[0.625rem] text-center">
            <PortableTextComponent content={textContent} />
          </div>
        )}
      </div>

      {cardItems && cardItems.length > 0 && (
        <div className="grid grid-cols-1 items-center md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cardItems.map((cardItem, index) => {
            return <CustomCard {...cardItem} key={index} />;
          })}
        </div>
      )}
    </article>
  );
};
