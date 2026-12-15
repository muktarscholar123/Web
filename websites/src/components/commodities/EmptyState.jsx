import { SearchX } from 'lucide-react';
import Button from '../common/Button';

export default function EmptyState({ searchQuery, selectedCategory, onReset }) {
  return (
    <div className="empty-state" role="status">
      <div className="empty-state__icon" aria-hidden="true">
        <SearchX size={24} />
      </div>
      <h2>No matching commodities found</h2>
      <p className="empty-state__text">
        No sample commodities match
        {searchQuery ? ` “${searchQuery}”` : ' your current search'}
        {selectedCategory && selectedCategory !== 'All'
          ? ` in the ${selectedCategory} category`
          : ''}
        . Try clearing your search terms or viewing all categories.
      </p>
      <Button variant="primary" size="medium" onClick={onReset}>
        Reset Filters
      </Button>
    </div>
  );
}
