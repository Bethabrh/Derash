import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    if (title) {
      document.title = `${title} | ደራሽ (DERASH)`;
    } else {
      document.title = 'ደራሽ (DERASH) | የአማርኛ የድምጽ የመጀመሪያ እርዳታ መመሪያ';
    }
  }, [title]);
}
