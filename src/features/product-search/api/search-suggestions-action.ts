'use server';

import { getSearchSuggestionsByQuery } from './get-search-suggestions-by-query';
import type { SearchSuggestionsDto } from '../model/types';

export async function searchSuggestionsAction(
  query: string,
): Promise<SearchSuggestionsDto> {
  try {
    return await getSearchSuggestionsByQuery(query);
  } catch (error) {
    console.error('[SEARCH_SUGGESTIONS_ACTION_ERROR]:', error);
    return { categories: [], brands: [], products: [] };
  }
}
