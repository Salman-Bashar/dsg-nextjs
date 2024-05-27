import { ICustomCardListSection } from './interface';
import { PortableTextComponent } from '@/components/portable-text';
import { CustomCard } from '@/components/cards/custom';

/**
 * `CustomCardList` is a functional component that represents an custom card list section.
 */
export const CustomCardListSection = ({
  textContent,
  items,
}: ICustomCardListSection) => {
  return (
    <section className={'section-padding-secondary'}>
      <div className={'container'}>
        {textContent && (
          <div className="mx-auto text-center lg:max-w-[36.875rem]">
            <PortableTextComponent content={textContent} />
          </div>
        )}

        {items && items.length > 0 && (
          <div className="flex flex-row flex-wrap justify-center gap-[1.875rem] pt-5">
            {items.map((item, index) => {
              return (
                <div key={index} className="max-w-[22.25rem]">
                  <CustomCard {...item} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
