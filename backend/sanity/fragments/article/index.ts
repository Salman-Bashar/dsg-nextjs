import { groq } from 'next-sanity';
import { SANITY_IMAGE_QUERY_FRAGMENT } from '../root/media/image';

export const SANITY_POTPOURRI_ARTICLE_CARD_QUERY_FRAGMENT = groq`
    "slug": seo.slug.current,
    title,
    authorInfo,
    image {
        ${SANITY_IMAGE_QUERY_FRAGMENT}
    },
`;
