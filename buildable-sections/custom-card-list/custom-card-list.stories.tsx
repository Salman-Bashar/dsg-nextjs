import type { Meta, StoryObj } from '@storybook/react';
import { CustomCardListSection } from '.';
import { customCardListProps } from './story-props';

const meta: Meta<typeof CustomCardListSection> = {
  title: 'Buildable Sections/Custom Card List Section',
  component: CustomCardListSection,
  tags: ['autodocs'],
  args: { ...customCardListProps },
  argTypes: {
    textContent: {
      table: {
        disable: true,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="section-padding-primary">
        <div className="container">
          <Story />
        </div>
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof CustomCardListSection>;

export const Primary: Story = {};
