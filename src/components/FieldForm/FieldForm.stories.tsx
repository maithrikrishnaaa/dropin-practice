import type { Meta, StoryObj } from '@storybook/preact';
import { FieldForm } from './FieldForm';

const meta: Meta<typeof FieldForm> = {
  title: 'Practice/FieldForm',
  component: FieldForm,
};

export default meta;

type Story = StoryObj<typeof FieldForm>;

export const Default: Story = {};
