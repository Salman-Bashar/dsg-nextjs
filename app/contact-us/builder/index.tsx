import { SchemaMarkupScript } from '@/components/schema-markup-script';
import { HeroBuilder } from '@/buildable-heroes';
import { SectionBuilder } from '@/buildable-sections';
import { ISanityContactUsPageQueryResponse } from './interface';
import { TextComponent } from '@/components/text-component';
import { getRelativeURL } from '@/lib/routes';

interface Props {
  data: ISanityContactUsPageQueryResponse;
}

export default function ContactUsPageBuilder({ data }: Props) {
  const { hero, schemaMarkupDefinitions, sections } = data;

  return (
    <>
      {schemaMarkupDefinitions && (
        <SchemaMarkupScript schemaMarkups={schemaMarkupDefinitions} />
      )}
      <HeroBuilder hero={hero} />
      <section className="section-padding-primary max-h-[100vh]">
        <TextComponent
          title="Contact Us Form is under construction"
          titleSize="h1"
          buttons={[
            {
              disabled: false,
              href: getRelativeURL('homePage'),
              label: 'Go to Home Page',
            },
          ]}
        />
      </section>
      <SectionBuilder sections={sections} />
    </>
  );
}
