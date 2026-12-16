import { useEffect } from 'react';

function setMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageTitle(title, description = '') {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | MUKSAFAL Agric & Trading`
      : 'MUKSAFAL Agric & Trading';
    document.title = fullTitle;

    if (description) {
      setMetaTag('name', 'description', description);
      setMetaTag('property', 'og:description', description);
    }
    setMetaTag('property', 'og:title', fullTitle);
  }, [title, description]);
}
