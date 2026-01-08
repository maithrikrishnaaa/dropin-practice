import type { Meta, StoryObj } from '@storybook/preact';
import { WishlistProductCard } from './WishlistProductCard';

const meta: Meta<typeof WishlistProductCard> = {
  title: 'Practice/WishlistProductCard',
  component: WishlistProductCard,
};

export default meta;

type Story = StoryObj<typeof WishlistProductCard>;

export const Default: Story = {
  args: {
    sku: 'WISH-001',
    title: 'Wish Product',
    imageSrc: '',
    price: 29.99,
    onMoveToCart: (sku: string) => console.log('move', sku),
    onRemove: (sku: string) => console.log('remove', sku),
  },
};
