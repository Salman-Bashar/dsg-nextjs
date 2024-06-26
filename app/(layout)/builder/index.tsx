import { SchemaMarkupScript } from '@/components/schema-markup-script';
import { ISanityLayoutData } from './interface';
import { Header } from './sub-sections/header';
import { Footer } from './sub-sections/footer';
// import { extractSanityLinks } from '@/lib/extract-sanity-link';
import { IHeader } from './sub-sections/header/interface';
import { getRelativeURL } from '@/lib/routes';
import { footerProps } from './sub-sections/footer/story-props';

export interface ILayoutBuilderProps {
  data: ISanityLayoutData;
  children: React.ReactNode;
}

export default function LayoutBuilder({ data, children }: ILayoutBuilderProps) {
  /* const headerMenuLinks = extractSanityLinks(data.header.menuLinks);
  const footerMenuLinks = extractSanityLinks(data.footer.menuLinks); */

  const headerMenuLinks: IHeader = {
    menuLinks: [
      { label: 'Home', href: getRelativeURL('homePage'), disabled: false },
      {
        label: 'About',
        href: getRelativeURL('generalPage', 'about-us'),
        disabled: false,
      },
      {
        label: 'Potpourri',
        href: getRelativeURL('potpourriPage'),
        disabled: false,
      },
      {
        label: 'Retail',
        href: getRelativeURL('generalPage', 'retail'),
        disabled: false,
      },
      {
        label: 'Consumer Products',
        href: getRelativeURL('generalPage', 'consumer-products'),
        disabled: false,
      },
      {
        label: 'Consumer Goods',
        href: getRelativeURL('generalPage', 'consumer-goods'),
        disabled: false,
      },
    ],
    cta: {
      disabled: false,
      href: getRelativeURL('homePage'),
      label: 'Contact Us',
    },
  };

  return (
    <>
      {data.schemaMarkupDefinitions && (
        <SchemaMarkupScript schemaMarkups={data.schemaMarkupDefinitions} />
      )}
      <Header {...headerMenuLinks} />
      {children}
      <Footer {...footerProps} />
    </>
  );
}
