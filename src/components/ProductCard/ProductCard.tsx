import { FunctionComponent, h } from 'preact';
import { useState } from 'preact/hooks';
import './ProductCard.css';
import { Card, Image, Price, Button, Incrementer } from '@adobe-commerce/elsie/components';

export interface ProductCardProps {
  sku: string;
  title: string;
  imageSrc?: string;
  price?: number;
  onAddToCart?: (sku: string, quantity: number) => void;
}

export const ProductCard: FunctionComponent<ProductCardProps> = ({
  sku,
  title,
  imageSrc,
  price = 0,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    onAddToCart?.(sku, quantity);
    alert(`Added ${quantity} of ${sku} to cart`);
  };

  return (
    <Card className="product-card">
      <div className="product-card__media">
        {imageSrc ? <Image src={imageSrc} alt={title} /> : <div className="product-card__placeholder">No image</div>}
      </div>

      <div className="product-card__body">
        <h3 className="product-card__title">{title}</h3>
        <div className="product-card__sku">SKU: {sku}</div>
        <div className="product-card__price">{price ? <Price value={price} /> : null}</div>
        <div className="product-card__controls">
          <Incrementer value={quantity} onValue={(v: number) => setQuantity(v)} />
          <Button variant="primary" onClick={handleAdd}>Add to cart</Button>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;
