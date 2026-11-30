'use client';

import { useEffect, useState } from 'react';
import { searchSuggestionsAction } from '../api/search-suggestions-action';
import type { SearchSuggestionsDto } from './types';

const INITIAL_SUGGESTIONS: SearchSuggestionsDto = {
  categories: [],
  brands: [],
  products: [],
};

export function useSearchSuggestions() {
  const [query, setQuery] = useState('');
  const [data, setData] = useState<{
    forQuery: string;
    suggestions: SearchSuggestionsDto;
  }>({
    forQuery: '',
    suggestions: INITIAL_SUGGESTIONS,
  });

  const trimmed = query.trim();
  const isQueryValid = trimmed.length >= 2;

  useEffect(() => {
    if (!isQueryValid) return;

    let isCancelled = false;

    const timer = setTimeout(async () => {
      const result = await searchSuggestionsAction(trimmed);

      if (!isCancelled) {
        setData({ forQuery: trimmed, suggestions: result });
      }
    }, 350);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [trimmed, isQueryValid]);

  const isLoading = isQueryValid && data.forQuery !== trimmed;
  const suggestions = isQueryValid ? data.suggestions : INITIAL_SUGGESTIONS;

  return {
    query,
    setQuery,
    suggestions,
    isLoading,
  };
}
