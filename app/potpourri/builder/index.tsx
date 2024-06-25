import { SchemaMarkupScript } from '@/components/schema-markup-script';
import { HeroBuilder } from '@/buildable-heroes';
import { SectionBuilder } from '@/buildable-sections';
import { ISanityPotpouttinPageQueryResponse } from './interface';
import { ArticlesListSectionBuilder } from '@/buildable-sections/articles-list/builder';

interface Props {
  data: ISanityPotpouttinPageQueryResponse;
}

export default function PotpourriPageBuilder({ data }: Props) {
  const { hero, schemaMarkupDefinitions, sections, articles } = data;

  return (
    <>
      {schemaMarkupDefinitions && (
        <SchemaMarkupScript schemaMarkups={schemaMarkupDefinitions} />
      )}
      <HeroBuilder hero={hero} />
      {articles && articles.length > 0 && (
        <ArticlesListSectionBuilder
          type="potpourri-article"
          potpourriArticles={articles}
          _type={'articlesListSection'}
        />
      )}
      <SectionBuilder sections={sections} />
    </>
  );
}
