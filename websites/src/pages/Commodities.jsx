import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import PageHeading from '../components/common/PageHeading';
import Button from '../components/common/Button';
import CommoditySearch from '../components/commodities/CommoditySearch';
import CategoryFilter from '../components/commodities/CategoryFilter';
import CommodityGrid from '../components/commodities/CommodityGrid';
import EmptyState from '../components/commodities/EmptyState';
import { useSiteData } from '../context/SiteDataContext';
import { usePageTitle } from '../utils/usePageTitle';

const PAGE_SIZE = 6;

export default function Commodities() {
  const { products, productCategories } = useSiteData();

  usePageTitle(
    'Our Products',
    'Browse agricultural products offered by MUKSAFAL Agric & Trading. Search by product name, filter by category, view specifications, and enquire directly.'
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const categoryNames = useMemo(() => {
    const names = new Set(['All']);
    productCategories.forEach((cat) => {
      if (cat?.name) names.add(cat.name);
    });
    products.forEach((prod) => {
      if (prod?.category) names.add(prod.category);
    });
    return Array.from(names);
  }, [productCategories, products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = `${item.name} ${item.category} ${item.shortDescription} ${
        item.fullDescription || ''
      }`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [products, searchQuery, selectedCategory]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;
  const isFiltered = searchQuery.trim() !== '' || selectedCategory !== 'All';
  const hasSampleItems = products.some((p) => p.isSample);

  function handleSearchChange(next) {
    setSearchQuery(next);
    setVisibleCount(PAGE_SIZE);
  }

  function handleCategoryChange(next) {
    setSelectedCategory(next);
    setVisibleCount(PAGE_SIZE);
  }

  function handleResetFilters() {
    setSearchQuery('');
    setSelectedCategory('All');
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <>
      <PageHeading
        eyebrow="Our Products"
        title="MUKSAFAL Agricultural Products"
        intro="Explore agricultural products supplied by MUKSAFAL Agric & Trading. Search, filter by category, view full specifications, or send an enquiry."
      />

      <section className="section" aria-label="Product search and catalogue">
        <PageContainer>
          {hasSampleItems ? (
            <div className="sample-banner" role="note">
              <Info size={18} className="sample-banner__icon" aria-hidden="true" />
              <div>
                <strong>Product catalogue note:</strong> Entries marked as illustrative samples
                can be updated, replaced, or expanded anytime by authorised MUKSAFAL staff via
                the Administrator Dashboard.
              </div>
            </div>
          ) : null}

          <div className="catalog-toolbar">
            <CommoditySearch value={searchQuery} onChange={handleSearchChange} />
            <CategoryFilter
              categories={categoryNames}
              selectedCategory={selectedCategory}
              onSelect={handleCategoryChange}
            />
          </div>

          <div className="catalog-meta-bar" aria-live="polite">
            <span>
              Showing <strong>{displayedProducts.length}</strong> of{' '}
              <strong>{filteredProducts.length}</strong> matching products
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            </span>
            {isFiltered ? (
              <Button variant="text" size="small" onClick={handleResetFilters}>
                Clear filters
              </Button>
            ) : null}
          </div>

          {displayedProducts.length > 0 ? (
            <>
              <CommodityGrid commodities={displayedProducts} />
              {hasMore ? (
                <div className="mt-10 flex justify-center">
                  <Button
                    variant="outline"
                    size="large"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    Load More Products ({filteredProducts.length - displayedProducts.length}{' '}
                    remaining)
                  </Button>
                </div>
              ) : null}
            </>
          ) : (
            <EmptyState
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              onReset={handleResetFilters}
            />
          )}
        </PageContainer>
      </section>
    </>
  );
}
