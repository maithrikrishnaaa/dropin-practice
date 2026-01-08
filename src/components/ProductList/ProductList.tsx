import { FunctionComponent, h } from 'preact';
import { useState } from 'preact/hooks';
import './ProductList.css';
import { ProductCard } from '../ProductCard/ProductCard';
import { SearchFilter } from '../SearchFilter/SearchFilter';

export interface ProductItem {
  sku: string;
  title: string;
  imageSrc?: string;
  price?: number;
  category?: string;
  inStock?: boolean;
}

export interface ProductListProps {
  products?: ProductItem[];
}

export const ProductList: FunctionComponent<ProductListProps> = ({ products }) => {
  // Fallback mock data if none provided
  const mock: ProductItem[] = [
    { sku: 'P-001', title: 'Blue Shirt', price: 29.99, category: 'clothing', inStock: true },
    { sku: 'P-002', title: 'Red Hat', price: 19.99, category: 'accessories', inStock: false },
    { sku: 'P-003', title: 'Green Shoes', price: 69.99, category: 'footwear', inStock: true },
    { sku: 'P-004', title: 'Yellow Scarf', price: 12.5, category: 'accessories', inStock: true },
  ];

  const list = products ?? mock;

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<string | null>(null);
  const [inStockOnly, setInStockOnly] = useState(false);

  const handleSearch = (q: string, f: string | null, inStock: boolean) => {
    setQuery(q);
    setFilter(f);
    setInStockOnly(inStock);
  };

  const filtered = list.filter((p) => {
    // query match in title (case-insensitive)
    const matchesQuery = q => (!q ? true : p.title.toLowerCase().includes(q.toLowerCase()));
    if (!matchesQuery(query)) return false;

    // filter by category if provided
    if (filter && filter !== 'all' && p.category !== filter) return false;

    // in-stock filter
    if (inStockOnly && !p.inStock) return false;

    return true;
  });

  // build available filters from list
  const categories = Array.from(new Set(list.map((p) => p.category).filter(Boolean))) as string[];
  const filterOptions = [{ value: 'all', text: 'All' }, ...categories.map((c) => ({ value: c, text: c }))];

  return (
    <div className="product-list">
      <SearchFilter
        initialQuery={query}
        initialFilter={filter}
        initialInStock={inStockOnly}
        filters={filterOptions}
        onSearch={handleSearch}
      />

      <div className="product-list__grid">
        {filtered.map((p) => (
          <ProductCard
            key={p.sku}
            sku={p.sku}
            title={p.title}
            imageSrc={p.imageSrc}
            price={p.price}
            onAddToCart={(sku, qty) => console.log('add', sku, qty)}
          />
        ))}

        {filtered.length === 0 && <div className="product-list__empty">No products match your search.</div>}
      </div>
    </div>
  );
};

export default ProductList;
