import { SANITY_LINK_QUERY_FRAGMENT } from '@/backend/sanity/fragments/root/link';
import { SANITY_IMAGE_QUERY_FRAGMENT } from '@/backend/sanity/fragments/root/media/image';
import { SANITY_PORTABLE_TEXT_QUERY_FRAGMENT } from '@/backend/sanity/fragments/root/portable-text';
import { groq } from 'next-sanity';

const ARTICLE_CARD_QUERY_FRAGMENT = groq`
    "slug": seo.slug.current,
    title,
    image {
        ${SANITY_IMAGE_QUERY_FRAGMENT}
    }
`;

export const SANITY_ARTICLES_LIST_SECTION_FRAGMENT = groq`
    _type == 'articlesListSection' => @-> {
        _type,
        textContent[]{
            ${SANITY_PORTABLE_TEXT_QUERY_FRAGMENT}
        },
        ctaLink {
            ${SANITY_LINK_QUERY_FRAGMENT}
        },
        articles[] -> {
            ${ARTICLE_CARD_QUERY_FRAGMENT}
        }
    }
`;
