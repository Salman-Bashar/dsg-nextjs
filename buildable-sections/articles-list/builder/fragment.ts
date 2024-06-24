import { SANITY_POTPOURRI_ARTICLE_CARD_FULL_QUERY_FRAGMENT } from '@/backend/sanity/fragments/potpourri-article';
import { SANITY_LINK_QUERY_FRAGMENT } from '@/backend/sanity/fragments/root/link';
import { SANITY_PORTABLE_TEXT_QUERY_FRAGMENT } from '@/backend/sanity/fragments/root/portable-text';
import { groq } from 'next-sanity';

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
            ${SANITY_POTPOURRI_ARTICLE_CARD_FULL_QUERY_FRAGMENT}
        }
    }
`;
