import { SANITY_EXTERNAL_ARTICLE_CARD_QUERY_FRAGMENT } from '@/backend/sanity/fragments/external-article';
import { SANITY_COMMON_PAGE_QUERY_FRAGMENT } from '@/backend/sanity/fragments/root/page';
import { SANITY_SEO_DATA_QUERY_FRAGMENT } from '@/backend/sanity/fragments/root/seo';
import groq from 'groq';

export const SANITY_ARTICLES_LIST_PAGE_QUERY = groq`
	*[_type == "articlesPage"][0]{
		${SANITY_COMMON_PAGE_QUERY_FRAGMENT},
		"externalArticles": *[ _type == "externalArticle" ] | order(title desc) {
			${SANITY_EXTERNAL_ARTICLE_CARD_QUERY_FRAGMENT}
		}
	}
`;

export const SANITY_ARTICLES_LIST_PAGE_SEO_QUERY = groq`
	*[_type == "articlesPage"][0]{
		${SANITY_SEO_DATA_QUERY_FRAGMENT}
	}
`;
