import { groq } from 'next-sanity';

export const SANITY_EXTERNAL_ARTICLE_CARD_QUERY_FRAGMENT = groq`
    "slug": seo.slug.current,
    title,
    source,
`;
