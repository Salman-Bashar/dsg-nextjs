import { SANITY_PORTABLE_TEXT_QUERY_FRAGMENT } from '@/backend/sanity/fragments/root/portable-text';
import { SANITY_SOLUTION_CARD_QUERY_FRAGMENT } from '@/backend/sanity/fragments/solution';
import { groq } from 'next-sanity';

export const SANITY_SECONDARY_SLIDER_SECTION_FRAGMENT = groq`
    _type == 'secondarySliderSection' => @-> {
        _type,
        textContent[]{
            ${SANITY_PORTABLE_TEXT_QUERY_FRAGMENT}
        },
        items[] {
            ${SANITY_SOLUTION_CARD_QUERY_FRAGMENT}
        }
    }
`;
