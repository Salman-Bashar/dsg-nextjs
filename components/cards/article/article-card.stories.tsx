import type { Meta, StoryObj } from '@storybook/react';
import { ArticleCard } from '.';
import { articleCardProps } from './story-props';

// More on how to set up stories at: https://storybook.js.org/docs/react/writing-stories/introduction
const meta: Meta<typeof ArticleCard> = {
  title: 'Components/Cards/Article',
  component: ArticleCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ArticleCard>;

// More on writing stories with args: https://storybook.js.org/docs/react/writing-stories/args
export const Default: Story = {
  args: articleCardProps,
  decorators: [
    (Story) => (
      <div className="py-16">
        <div className="container">
          <div className="mx-auto max-w-[22.9375rem]">
            <Story />
          </div>
        </div>
      </div>
    ),
  ],
};

export const Grid: Story = {
  args: articleCardProps,
  decorators: [
    (Story) => (
      <div className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            <div className="max-w-[22.9375rem]">
              <Story />
            </div>

            <div className="max-w-[22.9375rem]">
              <Story />
            </div>
            <div className="max-w-[22.9375rem]">
              <Story />
            </div>
            <div className="max-w-[22.9375rem]">
              <Story />
            </div>
            <div className="max-w-[22.9375rem]">
              <Story />
            </div>
          </div>
        </div>
      </div>
    ),
  ],
};
