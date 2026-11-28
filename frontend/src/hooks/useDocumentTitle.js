import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export function useDocumentTitle(title) {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = title ? `${title} | ${t.meta.brandTitle}` : t.meta.defaultTitle;
  }, [title, t]);
}
