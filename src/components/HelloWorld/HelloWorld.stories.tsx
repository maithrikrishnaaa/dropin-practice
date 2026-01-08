import type { Meta, StoryObj } from '@storybook/preact';
import { HelloWorld } from './HelloWorld';

const meta: Meta<typeof HelloWorld> = {
  title: 'Practice/HelloWorld',
  component: HelloWorld,
};

export default meta;

type Story = StoryObj<typeof HelloWorld>;

export const Default: Story = {
  args: {
    message: 'Hello Drop-in!',
  },
};
