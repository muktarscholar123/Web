import { Search, X } from 'lucide-react';

export default function CommoditySearch({ value, onChange }) {
  return (
    <div className="catalog-search">
      <label htmlFor="commodity-search-input" className="catalog-search__label">
        Search commodities
      </label>
      <div className="catalog-search__input-wrap">
        <Search size={18} className="catalog-search__icon" aria-hidden="true" />
        <input
          id="commodity-search-input"
          type="search"
          className="catalog-search__input"
          placeholder="Search by commodity name or description (e.g., maize, sesame, feed)..."
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {value ? (
          <button
            type="button"
            className="catalog-search__clear"
            aria-label="Clear search query"
            onClick={() => onChange('')}
          >
            <X size={16} aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
