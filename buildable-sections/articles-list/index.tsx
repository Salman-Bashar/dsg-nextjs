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
          <div className="grid grid-cols-1 gap-[1.6875rem] md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {articles.map((article, index) => {
              return <ArticleCard {...article} key={index} />;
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
