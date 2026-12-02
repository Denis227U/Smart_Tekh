import { RefObject, SubmitEvent } from 'react';
import { Button, Field } from '@/src/shared/ui/client';
import s from './search-form.module.scss';

export const SearchForm = ({
  query,
  onChange,
  onSubmit,
  onClearOrClose,
  inputRef,
  placeholder = 'Введите запрос, например «Smart balance»',
  showActionBtn,
  variant = 'desktop',
}: {
  query: string;
  onChange: (value: string) => void;
  onSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
  onClearOrClose: () => void;
  inputRef?: RefObject<HTMLInputElement | null>;
  placeholder?: string;
  showActionBtn: boolean;
  variant?: 'desktop' | 'mobile';
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className={s.form}
      data-variant={variant}
    >
      <Field
        ref={inputRef}
        label='Ваш запрос'
        isVisibleLabel={false}
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={s.fieldWrapper}
        autoComplete='off'
        autoFocus={variant === 'mobile'}
      />
      {showActionBtn && (
        <Button
          type='button'
          className={s.actionBtn}
          onClick={onClearOrClose}
          aria-label={query ? 'Очистить поиск' : 'Закрыть поиск'}
        >
          ✕
        </Button>
      )}
    </form>
  );
};
