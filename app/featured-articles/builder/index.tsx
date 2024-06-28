import { SchemaMarkupScript } from '@/components/schema-markup-script';
import { HeroBuilder } from '@/buildable-heroes';
import { SectionBuilder } from '@/buildable-sections';
import { ISanityFeaturedArticlesListPageQueryResponse } from './interface';
import { ArticlesListSectionBuilder } from '@/buildable-sections/articles-list/builder';

interface Props {
  data: ISanityFeaturedArticlesListPageQueryResponse;
}

export default function FeaturedArticlesPageBuilder({ data }: Props) {
  const { hero, schemaMarkupDefinitions, sections, featuredArticles } = data;

  return (
    <>
      {schemaMarkupDefinitions && (
        <SchemaMarkupScript schemaMarkups={schemaMarkupDefinitions} />
      )}
      <HeroBuilder hero={hero} />
      {featuredArticles && featuredArticles.length > 0 && (
        <ArticlesListSectionBuilder
          type="featured"
          featuredArticles={featuredArticles}
          _type={'articlesListSection'}
        />
      )}
      <SectionBuilder sections={sections} />
    </>
  );
}
