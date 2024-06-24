import type { Meta, StoryObj } from '@storybook/react';
import { PrimaryCard } from '.';
import { primaryCardProps } from './story-props';

// More on how to set up stories at: https://storybook.js.org/docs/react/writing-stories/introduction
const meta: Meta<typeof PrimaryCard> = {
  title: 'Components/Cards/Primary',
  component: PrimaryCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof PrimaryCard>;

// More on writing stories with args: https://storybook.js.org/docs/react/writing-stories/args
export const Default: Story = {
  args: primaryCardProps,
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
  args: primaryCardProps,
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
