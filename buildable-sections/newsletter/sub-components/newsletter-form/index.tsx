'use client';

import { CustomButton } from '@/components/button';
import { InputControl } from '@/components/inputs/input-control';
import { INewsletterSection, NewsletterFormState } from '../../interface';
import { ChangeEvent, FormEvent, useState } from 'react';

export const NewsletterForm = ({
  ctaLabel,
}: Pick<INewsletterSection, 'ctaLabel'>) => {
  const formInitialValue: NewsletterFormState = {
    firstName: '',
  };

  const [formState, setFormState] =
    useState<NewsletterFormState>(formInitialValue);

  const handleFormElementChange = (event: ChangeEvent<HTMLInputElement>) => {
    const element = event.target;

    setFormState((prevValue) => {
      let newStateValue: NewsletterFormState = { ...prevValue };
      newStateValue = { ...newStateValue, [element.name]: element.value };

      return newStateValue;
    });
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: Handle form submission
    alert(formState.firstName);
  };
  return (
    <form
      onSubmit={handleFormSubmit}
      className="flex w-full flex-col gap-[0.5rem] lg:flex-row"
    >
      <InputControl
        name="firstName"
        type="text"
        placeholder="First name"
        value={formState.firstName}
        onInputChange={handleFormElementChange}
        className="rounded-32 py-[0.875rem] pl-[1.25rem]"
        required
      />

      <CustomButton
        type="submit"
        colorScheme="secondary"
        disabled={false}
        className="whitespace-nowrap"
      >
        {ctaLabel || 'Subscribe'}
      </CustomButton>
    </form>
  );
};
