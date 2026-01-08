import { FunctionComponent, h } from 'preact';
import './WishlistProductCard.css';
import { Card, Image, Price, Button } from '@adobe-commerce/elsie/components';

export interface WishlistProductCardProps {
  sku: string;
  title: string;
  imageSrc?: string;
  price?: number;
  onMoveToCart?: (sku: string) => void;
  onRemove?: (sku: string) => void;
}

export const WishlistProductCard: FunctionComponent<WishlistProductCardProps> = ({
  sku,
  title,
  imageSrc,
  price = 0,
  onMoveToCart,
  onRemove,
}) => {
  const handleMove = () => {
    onMoveToCart?.(sku);
    alert(`Moved ${sku} to cart`);
  };

  const handleRemove = () => {
    onRemove?.(sku);
    alert(`Removed ${sku} from wishlist`);
  };

  return (
    <Card className="wishlist-product-card">
      <div className="wishlist-product-card__media">
        {imageSrc ? <Image src={imageSrc} alt={title} /> : <div className="placeholder">No image</div>}
      </div>

      <div className="wishlist-product-card__body">
        <h4>{title}</h4>
        <div className="sku">SKU: {sku}</div>
        <div className="price">{price ? <Price value={price} /> : null}</div>
        <div className="actions">
          <Button variant="secondary" onClick={handleMove}>Move to cart</Button>
          <Button variant="secondary" onClick={handleRemove}>Remove</Button>
        </div>
      </div>
    </Card>
  );
};

export default WishlistProductCard;
