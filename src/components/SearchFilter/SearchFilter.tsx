import { FunctionComponent, h } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import './SearchFilter.css';
import { Input, Picker, Checkbox, Button } from '@adobe-commerce/elsie/components';

export interface FilterOption {
  value: string;
  text?: string;
}

export interface SearchFilterProps {
  initialQuery?: string;
  initialFilter?: string | null;
  initialInStock?: boolean;
  filters?: FilterOption[];
  onSearch?: (query: string, filter: string | null, inStock: boolean) => void;
}

export const SearchFilter: FunctionComponent<SearchFilterProps> = ({
  initialQuery = '',
  initialFilter = null,
  initialInStock = false,
  filters = [],
  onSearch,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<string | null>(initialFilter);
  const [inStock, setInStock] = useState(initialInStock);

  // Keep internal state in sync if props change
  useEffect(() => setQuery(initialQuery), [initialQuery]);
  useEffect(() => setFilter(initialFilter), [initialFilter]);
  useEffect(() => setInStock(initialInStock), [initialInStock]);

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    onSearch?.(query, filter, inStock);
  };

  const handleClear = () => {
    setQuery('');
    setFilter(null);
    setInStock(false);
    onSearch?.('', null, false);
  };

  return (
    <form className="search-filter" onSubmit={handleSubmit}>
      <div className="search-filter__row">
        <Input
          name="search"
          value={query}
          onValue={(v: any) => setQuery(v)}
          floatingLabel="Search"
        />
      </div>

      <div className="search-filter__row">
        <Picker
          name="filter"
          value={filter ?? ''}
          placeholder="Select filter"
          options={filters.map((f) => ({ value: f.value, text: f.text ?? f.value }))}
          handleSelect={(e: Event) => setFilter((e.target as HTMLSelectElement).value || null)}
        />
      </div>

      <div className="search-filter__row search-filter__row--inline">
        <Checkbox name="inStock" checked={inStock} onChange={(e: any) => setInStock(e.target.checked)} label="In stock only" />
        <div className="search-filter__actions">
          <Button variant="secondary" onClick={handleClear} type="button">Clear</Button>
          <Button variant="primary" type="submit">Search</Button>
        </div>
      </div>
    </form>
  );
};

export default SearchFilter;
