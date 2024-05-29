import { CustomButton } from '@/components/button';
import { IArticlesListSection } from './interface';
import { PortableTextComponent } from '@/components/portable-text';
import { ArticleCard } from '@/components/cards/article';

/**
 * `ArticlesList` is a functional component that represents an articles list section.
 */
export const ArticlesListSection = ({
  textContent,
  articles,
  ctaLink,
}: IArticlesListSection) => {
  return (
    <section className={'section-padding-secondary'}>
      <div className={'container flex flex-col justify-center gap-[1.875rem]'}>
        {textContent && (
          <div className="text-center">
            <PortableTextComponent content={textContent} />
          </div>
        )}

        {articles && articles.length > 0 && (
          <div className="flex flex-row flex-wrap justify-center gap-[1.875rem] pt-5 lg:pt-[1.875rem]">
            {articles.map((article, index) => {
              return (
                <div
                  key={index}
                  className="max-w-[22.0625rem] lg:max-w-[16.5625rem]"
                >
                  <ArticleCard {...article} />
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
