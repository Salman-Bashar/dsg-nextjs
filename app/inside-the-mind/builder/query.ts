import { SANITY_INSIDE_THE_MIND_ARTICLE_FULL_QUERY_FRAGMENT } from '@/backend/sanity/fragments/inside-the-mind-article';
import { SANITY_COMMON_PAGE_QUERY_FRAGMENT } from '@/backend/sanity/fragments/root/page';
import { SANITY_SEO_DATA_QUERY_FRAGMENT } from '@/backend/sanity/fragments/root/seo';
import groq from 'groq';

export const SANITY_INSIDE_THE_MIND_PAGE_QUERY = groq`
	*[_type == "insideTheMindPage"][0]{
		${SANITY_COMMON_PAGE_QUERY_FRAGMENT},
		"articles": *[ _type == "insideTheMindArticle" ] | order(_createdAt desc) {
			${SANITY_INSIDE_THE_MIND_ARTICLE_FULL_QUERY_FRAGMENT}
		}
	}
`;

export const SANITY_INSIDE_THE_MIND_PAGE_SEO_QUERY = groq`
	*[_type == "insideTheMindPage"][0]{
		${SANITY_SEO_DATA_QUERY_FRAGMENT}
	}
`;
