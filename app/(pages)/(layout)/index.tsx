import { sanityFetch } from '@/backend/sanity/fetch';
import LiveQuery from '@sanity/preview-kit/live-query';
import { draftMode } from 'next/headers';
import LayoutBuilder from '../../(layout)/builder';
import { ISanityLayoutData } from '../../(layout)/builder/interface';
import { SANITY_LAYOUT_QUERY } from '../../(layout)/builder/query';
import Preview from '../../(layout)/builder/preview';
import { REVALIDATE_TAGS } from '../../api/revalidate/common/constants';

interface Props {
  children: React.ReactNode;
}

export async function Layout({ children }: Props) {
  const sanityData = await sanityFetch<ISanityLayoutData>({
    query: SANITY_LAYOUT_QUERY,
    revalidate: 3600,
    tags: [REVALIDATE_TAGS.GLOBAL_SETTINGS, REVALIDATE_TAGS.LAYOUT],
  });

  const headerData: ISanityLayoutData['header'] = {
    menuLinks: sanityData.header.menuLinks,
    variant: 'white',
  };

  return (
    <LiveQuery
      enabled={draftMode().isEnabled}
      query={SANITY_LAYOUT_QUERY}
      initialData={sanityData}
      as={Preview}
    >
      <LayoutBuilder data={{ ...sanityData, header: headerData }}>
        {children}
      </LayoutBuilder>
    </LiveQuery>
  );
}
