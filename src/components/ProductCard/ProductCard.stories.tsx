import type { Meta, StoryObj } from '@storybook/preact';
import { ProductCard } from './ProductCard';

const meta: Meta<typeof ProductCard> = {
  title: 'Practice/ProductCard',
  component: ProductCard,
};

export default meta;

type Story = StoryObj<typeof ProductCard>;

export const Default: Story = {
  args: {
    sku: 'ABC123',
    title: 'Sample Product',
    imageSrc: '',
    price: 49.99,
    onAddToCart: (sku: string, quantity: number) => console.log('add', sku, quantity),
  },
};
