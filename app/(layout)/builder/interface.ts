import { ISanityLink } from '@/backend/sanity/fragments/root/link/interface';
import { ISanitySchemaMarkup } from '@/backend/sanity/fragments/root/schema-markup/interface';
import { HeaderVariants } from './sub-sections/header/interface';
import { SocialPlatformsEnum } from './sub-sections/footer/interface';

export interface ISanityLayoutData {
  schemaMarkupDefinitions?: ISanitySchemaMarkup;
  header: ISanityHeaderData;
  footer: ISanityFooterData;
}

interface ISanityHeaderData {
  menuLinks?: ISanityLink[];
  ctaButton?: ISanityLink;
  variant: HeaderVariants;
}

type SocialLink = {
  platform: SocialPlatformsEnum;
  link: string;
};

interface ISanityFooterData {
  menuLinks?: ISanityLink[];
  address?: string;
  copyrightText?: string;
  socialLinks?: SocialLink[];
  baseLinks?: ISanityLink[];
}
