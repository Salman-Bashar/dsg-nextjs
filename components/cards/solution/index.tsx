import { cn } from '@/lib/shadcn/utils';
import { ISolutionCard } from './interface';
import Image from 'next/image';
import { TextComponent } from '@/components/text-component';
import { CustomButton } from '@/components/button';

export const SolutionCard = ({
  activeIndex,
  cardIndex,
  solution,
  isActive,
}: ISolutionCard) => {
  return (
    <article
      className={cn(
        'relative min-h-[27rem] overflow-hidden rounded-20 transition-all duration-300 ease-linear md:scale-75',
        isActive && 'md:scale-100',
        activeIndex + 2 <= cardIndex && 'md:origin-left md:transform'
      )}
    >
      <div
        className={cn(
          'relative min-h-[27rem] transition-all',
          isActive &&
            'after:z-1 bg-black/50 after:absolute after:bottom-0 after:left-0 after:right-0 after:top-0'
        )}
      >
        <Image
          src={solution.image.src}
          alt={solution.image.src}
          blurDataURL={solution.image.lqip}
          fill
          sizes={`(min-width: 768px) 50vw, (min-width: 1024px) 33vw, (min-width: 1400px) 25vw, 100vw`}
          className="-z-1 object-cover"
        />
      </div>

      <div
        className={cn(
          'absolute bottom-0 left-0 top-0 z-10 flex h-full w-full flex-col justify-between p-6 opacity-0 transition-opacity md:p-8',
          isActive && 'opacity-100'
        )}
      >
        <TextComponent
          title={solution.textComponent.title}
          titleSize="h2"
          description={solution.textComponent.description}
          descriptionSize="s1"
          className="line-clamp-6 text-white"
        />

        {solution.link && (
          <div className="flex justify-end">
            <CustomButton
              type="link"
              colorScheme="secondary"
              disabled={false}
              href={solution.link.href}
            >
              {'Explore More...'}
            </CustomButton>
          </div>
        )}
      </div>
    </article>
  );
};
