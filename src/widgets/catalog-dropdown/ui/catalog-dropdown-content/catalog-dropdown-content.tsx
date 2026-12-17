'use client';

import { CategoryItem, type CategoryDto } from '@/src/entities/category';
import { cn } from '@/src/shared/lib';
import { Dropdown, DropdownItem } from '@/src/shared/ui/client';
import { CatalogTrigger } from '../catalog-trigger/catalog-trigger';
import s from './catalog-dropdown-content.module.scss';

export const CatalogDropdownContent = ({
  categories,
  defaultOpen,
}: {
  categories: CategoryDto[];
  defaultOpen: boolean;
}) => {
  const sortedCategories = categories.toSorted(
    (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
  );

  return (
    <nav key={defaultOpen ? 'catalog->open' : 'catalog->closed'}>
      <Dropdown
        containerClassName={s.container}
        listClassName={cn(s.list, 'custom-scroll')}
        trigger={<CatalogTrigger />}
        defaultOpen={defaultOpen}
        closeOnClickOutside={false}
        closeOnEscape={false}
      >
        {sortedCategories.map((category) => (
          <DropdownItem
            key={category.slug}
            className={s.item}
          >
            <CategoryItem
              category={category}
              className={s.link}
            />
          </DropdownItem>
        ))}
      </Dropdown>
    </nav>
  );
};
