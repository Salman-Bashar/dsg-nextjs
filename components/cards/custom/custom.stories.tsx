import type { Meta, StoryObj } from '@storybook/react';
import { customCardProps } from './story-props';
import { CustomCard } from '.';

// More on how to set up stories at: https://storybook.js.org/docs/react/writing-stories/introduction
const meta: Meta<typeof CustomCard> = {
  title: 'Components/Cards/Custom',
  component: CustomCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CustomCard>;

// More on writing stories with args: https://storybook.js.org/docs/react/writing-stories/args
export const Default: Story = {
  args: customCardProps,
  decorators: [
    (Story) => (
      <div className="py-16">
        <div className="container">
          <div className="mx-auto max-w-[22.5rem]">
            <Story />
          </div>
        </div>
      </div>
    ),
  ],
};
