export default function CategoryFilter({ categories, selectedCategory, onSelect }) {
  return (
    <div role="group" aria-label="Filter commodities by category" className="category-filter">
      {categories.map((category) => {
        const isSelected = category === selectedCategory;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isSelected}
            className={[
              'category-filter__btn',
              isSelected ? 'category-filter__btn--active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
