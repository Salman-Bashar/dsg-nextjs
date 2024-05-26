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
    <section className={'section-padding-primary'}>
      <div className={'container flex flex-col justify-center gap-[1.875rem]'}>
        {textContent && (
          <div className="mx-auto text-center lg:max-w-[36.875rem]">
            <PortableTextComponent content={textContent} />
          </div>
        )}

        {articles && articles.length > 0 && (
          <div className="flex flex-col gap-[1.6875rem] md:flex-row">
            {articles.map((article, index) => {
              return (
                <div className="w-full lg:w-[16.5625rem]" key={index}>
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
