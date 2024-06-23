import { SANITY_PORTABLE_TEXT_QUERY_FRAGMENT } from '@/backend/sanity/fragments/root/portable-text';
import { SANITY_POTPOURRI_ARTICLE_CARD_PARTIAL_QUERY_FRAGMENT } from '@/backend/sanity/fragments/potpourri-article';
import { groq } from 'next-sanity';

export const SANITY_SECONDARY_SLIDER_SECTION_FRAGMENT = groq`
    _type == 'secondarySliderSection' => @-> {
        _type,
        textContent[]{
            ${SANITY_PORTABLE_TEXT_QUERY_FRAGMENT}
        },
        items[] {
            ${SANITY_POTPOURRI_ARTICLE_CARD_PARTIAL_QUERY_FRAGMENT}
        }
    }
`;
