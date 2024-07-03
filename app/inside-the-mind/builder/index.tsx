import { SchemaMarkupScript } from '@/components/schema-markup-script';
import { HeroBuilder } from '@/buildable-heroes';
import { SectionBuilder } from '@/buildable-sections';
import { ISanityInsideTheMindPageQueryResponse } from './interface';
import { ArticlesListSectionBuilder } from '@/buildable-sections/articles-list/builder';

interface Props {
  data: ISanityInsideTheMindPageQueryResponse;
}

export default function InsideTheMindPageBuilder({ data }: Props) {
  const { hero, schemaMarkupDefinitions, sections, articles } = data;

  return (
    <>
      {schemaMarkupDefinitions && (
        <SchemaMarkupScript schemaMarkups={schemaMarkupDefinitions} />
      )}
      <HeroBuilder hero={hero} />
      {articles && articles.length > 0 && (
        <ArticlesListSectionBuilder
          type="inside-the-mind"
          insideTheMindArticles={articles}
          _type={'articlesListSection'}
        />
      )}
      <SectionBuilder sections={sections} />
    </>
  );
}
