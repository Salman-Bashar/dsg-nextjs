'use client';

import { PortableTextComponent } from '@/components/portable-text';
import { ISecondarySliderSection } from './interface';
import { Carousel } from '@/components/carousel';
import { CarouselItem } from '@/components/carousel/sub-components/item';
import { SolutionCard } from '@/components/cards/solution';

/**
 * This carousel section renders an array of case study items.
 */
export const SecondarySliderSection = ({
  solutions,
  textContent,
}: ISecondarySliderSection) => {
  return (
    <section className="section-padding-secondary overflow-hidden">
      <div className="container">
        {textContent && (
          <div className="text-center">
            <PortableTextComponent content={textContent} />
          </div>
        )}

        <div className="mt-[1.875rem] lg:mt-[3.125rem]"></div>
        {solutions && solutions.length > 0 && (
          <Carousel
            itemsPerSlide={{
              initial: 1.1,
              sm: 1.2,
              md: 1.3,
              lg: 1.4,
              xl: 1.7,
              '2xl': 1.7,
            }}
            itemGap={{ initial: 16, sm: 16, md: 24, lg: 36, xl: 36, '2xl': 36 }}
            totalItem={solutions.length}
            loop={true}
            haveOffset
            hasNavigation
          >
            {({ activeIndex }) => (
              <>
                {solutions.map((solution, index) => (
                  <CarouselItem key={index}>
                    <SolutionCard
                      activeIndex={activeIndex}
                      cardIndex={index}
                      solution={solution}
                      isActive={
                        activeIndex === index ||
                        (solutions.length === activeIndex &&
                          activeIndex - 1 === index)
                      }
                    />
                  </CarouselItem>
                ))}
              </>
            )}
          </Carousel>
        )}
      </div>
    </section>
  );
};
