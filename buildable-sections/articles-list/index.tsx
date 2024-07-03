import { CustomButton } from '@/components/button';
import { IArticlesListSection } from './interface';
import { PortableTextComponent } from '@/components/portable-text';
import { PrimaryCard } from '@/components/cards/primary';
import { TertiaryCard } from '@/components/cards/tertiary';

/**
 * `ArticlesList` is a functional component that represents an articles list section.
 */
export const ArticlesListSection = ({
  type,
  textContent,
  potpourriArticles,
  featuredArticles,
  insideTheMindArticles,
  ctaLink,
}: IArticlesListSection) => {
  return (
    <section className={'section-padding-secondary'}>
      <div
        className={
          'container flex flex-col items-center justify-center gap-[1.25rem] md:gap-[1.875rem]'
        }
      >
        {textContent && (
          <div className="text-center">
            <PortableTextComponent content={textContent} />
          </div>
        )}

        {type == 'potpourri' &&
          potpourriArticles &&
          potpourriArticles.length > 0 && (
            <div className="flex flex-row flex-wrap items-center justify-center gap-5">
              {potpourriArticles.map((article, index) => {
                return (
                  <div key={index} className="max-w-[22.9375rem]">
                    <PrimaryCard {...article} />
                  </div>
                );
              })}
            </div>
          )}

        {type == 'featured' &&
          featuredArticles &&
          featuredArticles.length > 0 && (
            <div className="flex flex-row flex-wrap justify-center gap-5">
              {featuredArticles.map((article, index) => {
                return (
                  <div key={index} className="max-w-[22.9375rem]">
                    <TertiaryCard {...article} />
                  </div>
                );
              })}
            </div>
          )}

        {type == 'inside-the-mind' &&
          insideTheMindArticles &&
          insideTheMindArticles.length > 0 && (
            <div className="flex flex-row flex-wrap items-center justify-center gap-5">
              {insideTheMindArticles.map((article, index) => {
                return (
                  <div key={index} className="max-w-[22.9375rem]">
                    <PrimaryCard {...article} />
                  </div>
                );
              })}
            </div>
          )}

        {ctaLink && (
          <CustomButton {...ctaLink} className="mx-auto max-w-fit">
            {ctaLink.children}
          </CustomButton>
        )}
      </div>
    </section>
  );
};
