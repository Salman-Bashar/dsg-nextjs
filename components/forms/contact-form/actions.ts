'use server';

import { createTransport, SendMailOptions } from 'nodemailer';
import { IFormStatusState } from './interface';
import { generateReCaptchaToken } from '@/lib/generate-recaptcha-token';
import { validateRecaptchaToken } from '@/lib/validate-recaptcha-token';

export async function handleSubmit(
  prevState: IFormStatusState,
  formData: FormData
): Promise<IFormStatusState> {
  // Initialize an error object to collect validation errors
  const errors: IFormStatusState['error'] = {};

  const email = formData.get('email');
  /**
   * The following email regex allows
   * - any characters except whitespace and '@' before '@'
   * - any characters except whitespace and '@' after '@' and before '.'
   * - any characters except whitespace and '@' after '.'
   */
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email.toString())) {
    errors.email = 'Please enter a valid email address';
  }

  const fname = formData.get('fname');
  if (!fname) {
    errors.fname = 'First name is required';
  }

  const lname = formData.get('lname');
  if (!lname) {
    errors.lname = 'Last name is required';
  }

  // If there are any validation errors, return them
  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: 'Form values are not valid',
      error: errors,
    };
  }

  const token = await generateReCaptchaToken('contact_form');

  const failedFormState: IFormStatusState = {
    success: false,
    message: 'Form submission failed. Please try again later.',
  };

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
      const comment = formData.get('comment');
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
        subject: `Contact Form submitted by ${fname} ${lname}`,
        html: `
        <p><strong>Comment:</strong> ${comment}</p>
        <p><strong>First Name:</strong> ${fname}</p>
        <p><strong>Last Name:</strong> ${lname}</p>
        <p><strong>Email:</strong> ${email}</p>
      `,
      };

      await transporter.sendMail(mailOptions);

      return {
        success: true,
        message: 'Form successfully submitted.',
      };
    } catch (error) {
      console.log(error);
      return failedFormState;
    }
  } else {
    console.log('reCaptcha validation failed.');
    return failedFormState;
  }
}
