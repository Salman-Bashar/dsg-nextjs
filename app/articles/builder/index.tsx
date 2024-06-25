import { SchemaMarkupScript } from '@/components/schema-markup-script';
import { HeroBuilder } from '@/buildable-heroes';
import { SectionBuilder } from '@/buildable-sections';
import { ISanityArticlesListPageQueryResponse } from './interface';
import { ArticlesListSectionBuilder } from '@/buildable-sections/articles-list/builder';

interface Props {
  data: ISanityArticlesListPageQueryResponse;
}

export default function ArticlesPageBuilder({ data }: Props) {
  const { hero, schemaMarkupDefinitions, sections, externalArticles } = data;

  return (
    <>
      {schemaMarkupDefinitions && (
        <SchemaMarkupScript schemaMarkups={schemaMarkupDefinitions} />
      )}
      <HeroBuilder hero={hero} />
      {externalArticles && externalArticles.length > 0 && (
        <ArticlesListSectionBuilder
          type="external-article"
          externalArticles={externalArticles}
          _type={'articlesListSection'}
        />
      )}
      <SectionBuilder sections={sections} />
    </>
  );
}
