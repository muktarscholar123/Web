import { useEffect } from 'react';

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | MUKSAFAL Agric & Trading`
      : 'MUKSAFAL Agric & Trading';
  }, [title]);
}
