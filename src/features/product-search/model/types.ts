import type { CategoryDto } from '@/src/entities/category';
import type { ProductDto } from '@/src/entities/product';

export type SearchCategoryDto = Pick<CategoryDto, 'id' | 'name' | 'slug'>;

export type SearchProductDto = Pick<
  ProductDto,
  | 'id'
  | 'title'
  | 'slug'
  | 'brand'
  | 'price'
  | 'oldPrice'
  | 'coverThumbnail'
  | 'coverImageAlt'
  | 'categorySlug'
>;

export interface SearchSuggestionsDto {
  categories: SearchCategoryDto[];
  brands: string[];
  products: SearchProductDto[];
}

export interface SearchModalState {
  isOpen: boolean;
}

export interface SearchModalActions {
  openModal: () => void;
  closeModal: () => void;
}

export type SearchModalStore = SearchModalState & SearchModalActions;
