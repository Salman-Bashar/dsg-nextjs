import type { Meta, StoryObj } from '@storybook/react';
import { ArticlesListSection } from '.';
import { articlesListProps } from './story-props';

const meta: Meta<typeof ArticlesListSection> = {
  title: 'Buildable Sections/Articles List Section',
  component: ArticlesListSection,
  tags: ['autodocs'],
  args: { ...articlesListProps },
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

type Story = StoryObj<typeof ArticlesListSection>;

export const Primary: Story = {};
