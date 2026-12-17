'use client';

import { usePathname } from 'next/navigation';
import { useState } from 'react';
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
  const pathname = usePathname();

  const [prevPathname, setPrevPathname] = useState(pathname);
  const [prevDefaultOpen, setPrevDefaultOpen] = useState(defaultOpen);
  const [isOpen, setIsOpen] = useState(defaultOpen);

  if (pathname !== prevPathname || defaultOpen !== prevDefaultOpen) {
    setPrevPathname(pathname);
    setPrevDefaultOpen(defaultOpen);
    setIsOpen(defaultOpen);
  }

  const sortedCategories = categories.toSorted(
    (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
  );

  const handleItemClick = () => {
    if (!defaultOpen) {
      setIsOpen(false);
    }
  };

  return (
    <nav key={defaultOpen ? 'catalog->open' : 'catalog->closed'}>
      <Dropdown
        containerClassName={s.container}
        listClassName={cn(s.list, 'custom-scroll')}
        trigger={<CatalogTrigger />}
        open={isOpen}
        onOpenChange={setIsOpen}
        closeOnClickOutside={false}
        closeOnEscape={false}
      >
        {sortedCategories.map((category) => (
          <DropdownItem
            key={category.slug}
            className={s.item}
            onClick={handleItemClick}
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
