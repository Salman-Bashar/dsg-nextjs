import { ISanityLink } from '@/backend/sanity/fragments/root/link/interface';
import { ISanitySchemaMarkup } from '@/backend/sanity/fragments/root/schema-markup/interface';
import { HeaderVariants } from './sub-sections/header/interface';

export interface ISanityLayoutData {
  schemaMarkupDefinitions?: ISanitySchemaMarkup;
  header: ISanityHeaderData;
  footer: ISanityFooterData;
}

interface ISanityHeaderData {
  menuLinks: ISanityLink[];
  variant: HeaderVariants;
}

interface ISanityFooterData {
  menuLinks: ISanityLink[];
}
