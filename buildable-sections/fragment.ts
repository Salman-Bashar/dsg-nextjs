import { groq } from 'next-sanity';
import { SANITY_RICH_TEXT_SECTION_FRAGMENT } from './rich-text/builder/fragment';
import { SANITY_ARTICLES_LIST_SECTION_FRAGMENT } from './articles-list/builder/fragment';
import { SANITY_CUSTOM_CARD_LIST_SECTION_FRAGMENT } from './custom-card-list/builder/fragment';
import { SANITY_SOLUTIONS_LIST_SECTION_FRAGMENT } from './solutions-list/builder/fragment';

export const SANITY_PAGE_SECTIONS_QUERY_FRAGMENT = groq`
	${SANITY_RICH_TEXT_SECTION_FRAGMENT},
	${SANITY_ARTICLES_LIST_SECTION_FRAGMENT},
	${SANITY_CUSTOM_CARD_LIST_SECTION_FRAGMENT},
	${SANITY_SOLUTIONS_LIST_SECTION_FRAGMENT}
`;
