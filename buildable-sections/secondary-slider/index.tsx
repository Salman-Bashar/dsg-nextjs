import dynamic from 'next/dynamic';
import { PortableTextComponent } from '@/components/portable-text';
import { ISecondarySliderSection } from './interface';
import { CustomButton } from '@/components/button';

const SliderComponent = dynamic(() =>
  import('./slider').then((mod) => mod.SliderComponent)
);

/**
 * This carousel section renders an array of case study items.
 */
export const SecondarySliderSection = ({
  items,
  textContent,
  ctaLink,
}: ISecondarySliderSection) => {
  return (
    <section className="section-padding-secondary overflow-hidden">
      <div className="container flex flex-col gap-[1.875rem] md:gap-[3.125rem]">
        {textContent && (
          <div className="text-center">
            <PortableTextComponent content={textContent} />
          </div>
        )}

        {items && items.length > 0 && <SliderComponent items={items} />}

        {ctaLink && (
          <CustomButton
            {...ctaLink}
            type="link"
            colorScheme="primary"
            disabled={false}
            className="max-w-fit self-center px-[3rem]"
          >
            {ctaLink.label}
          </CustomButton>
        )}
      </div>
    </section>
  );
};
