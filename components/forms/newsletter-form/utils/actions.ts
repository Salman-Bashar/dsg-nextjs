'use server';

import { createTransport, SendMailOptions } from 'nodemailer';
import { IFormStatusState } from '../interface';
import { validateRecaptchaToken } from '@/lib/validate-recaptcha-token';
import { validateNewsletterForm } from './validate';

const failedFormState: IFormStatusState = {
  success: false,
  message: 'Form submission failed. Please try again later.',
};

export async function handleNewsletterFormAction(
  token: string | undefined,
  formData: FormData
): Promise<IFormStatusState> {
  const formValidation = validateNewsletterForm(formData);
  if (formValidation) {
    return formValidation;
  }

  if (!token) {
    console.error('reCaptcha token not found.');
    return failedFormState;
  }

  const validate = await validateRecaptchaToken(token);

  if (!validate) {
    console.error('reCaptcha validate response invalid.');
    return failedFormState;
  }

  if (validate.success == true) {
    // If validation passes, proceed with form processing
    try {
      const emailAddress = formData.get('emailAddress');
      const senderEmailAddress = process.env.SENDER_EMAIL_ADDRESS;
      const senderEmailPassword = process.env.SENDER_EMAIL_PASS;
      const receiverEmailAddress = process.env.RECEIVER_EMAIL_ADDRESS;
      const transporter = createTransport({
        host: 'smtp.office365.com',
        secure: false,
        port: 587,
        auth: {
          user: senderEmailAddress,
          pass: senderEmailPassword,
        },
      });

      const mailOptions: SendMailOptions = {
        from: senderEmailAddress,
        to: receiverEmailAddress,
        subject: `Newsletter Subscriber`,
        html: `
        <p>A user has subscribed for the newsletter!</p>
        <p><strong>Email:</strong> ${emailAddress}</p>
      `,
      };

      await transporter.sendMail(mailOptions);

      return {
        success: true,
        message: 'Form successfully submitted.',
      };
    } catch (error) {
      console.error(error);
      return failedFormState;
    }
  } else {
    console.error('reCaptcha validation failed.');
    return failedFormState;
  }
}
