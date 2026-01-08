import type { Meta, StoryObj } from '@storybook/preact';
import { SearchFilter } from './SearchFilter';

const meta: Meta<typeof SearchFilter> = {
  title: 'Practice/SearchFilter',
  component: SearchFilter,
};

export default meta;

type Story = StoryObj<typeof SearchFilter>;

export const Default: Story = {
  args: {
    initialQuery: '',
    initialFilter: null,
    initialInStock: false,
    filters: [
      { value: 'all', text: 'All' },
      { value: 'category-a', text: 'Category A' },
      { value: 'category-b', text: 'Category B' },
    ],
    onSearch: (q: string, f: string | null, inStock: boolean) => console.log('search', { q, f, inStock }),
  },
};
