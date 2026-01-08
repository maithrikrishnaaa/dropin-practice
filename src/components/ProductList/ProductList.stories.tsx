import type { Meta, StoryObj } from '@storybook/preact';
import { ProductList } from './ProductList';

const meta: Meta<typeof ProductList> = {
  title: 'Practice/ProductList',
  component: ProductList,
};

export default meta;

type Story = StoryObj<typeof ProductList>;

export const Default: Story = {
  args: {},
};
