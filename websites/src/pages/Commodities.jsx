import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import PageHeading from '../components/common/PageHeading';
import Button from '../components/common/Button';
import CommoditySearch from '../components/commodities/CommoditySearch';
import CategoryFilter from '../components/commodities/CategoryFilter';
import CommodityGrid from '../components/commodities/CommodityGrid';
import EmptyState from '../components/commodities/EmptyState';
import { COMMODITIES, COMMODITY_CATEGORIES } from '../data/commodities';
import { usePageTitle } from '../utils/usePageTitle';

export default function Commodities() {
  usePageTitle('Commodities');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCommodities = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return COMMODITIES.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const haystack = `${item.name} ${item.category} ${item.shortDescription}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [searchQuery, selectedCategory]);

  const isFiltered = searchQuery.trim() !== '' || selectedCategory !== 'All';

  function handleResetFilters() {
    setSearchQuery('');
    setSelectedCategory('All');
  }

  return (
    <>
      <PageHeading
        eyebrow="Commodity Catalogue"
        title="Agricultural Commodities"
        intro="Search and filter illustrative sample commodities across grains, cash crops, livestock feed ingredients, and processed agricultural goods."
      />

      <section className="section" aria-label="Commodity search and catalogue">
        <PageContainer>
          <div className="sample-banner" role="note">
            <Info size={18} className="sample-banner__icon" aria-hidden="true" />
            <div>
              <strong>Illustrative sample catalogue:</strong> The commodities below are
              local sample entries for frontend demonstration. They do not represent live
              inventory, confirmed pricing, or guaranteed availability until approved by
              MUKSAFAL Agric &amp; Trading.
            </div>
          </div>

          <div className="catalog-toolbar">
            <CommoditySearch value={searchQuery} onChange={setSearchQuery} />
            <CategoryFilter
              categories={COMMODITY_CATEGORIES}
              selectedCategory={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </div>

          <div className="catalog-meta-bar" aria-live="polite">
            <span>
              Showing <strong>{filteredCommodities.length}</strong> of{' '}
              <strong>{COMMODITIES.length}</strong> illustrative sample commodities
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            </span>
            {isFiltered ? (
              <Button variant="text" size="small" onClick={handleResetFilters}>
                Reset filters
              </Button>
            ) : null}
          </div>

          {filteredCommodities.length > 0 ? (
            <CommodityGrid commodities={filteredCommodities} />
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
