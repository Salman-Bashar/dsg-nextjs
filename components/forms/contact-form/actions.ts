'use server';

import { createTransport, SendMailOptions } from 'nodemailer';
import { IFormStatusState } from './interface';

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

  // If validation passes, proceed with form processing
  try {
    const comment = formData.get('comment');
    const emailAddress = process.env.EMAIL_USER;
    const emailPassword = process.env.EMAIL_PASS;
    const transporter = createTransport({
      service: 'smtp.office365.com',
      secure: true,
      port: 587,
      auth: {
        user: emailAddress,
        pass: emailPassword,
      },
    });

    const mailOptions: SendMailOptions = {
      from: emailAddress,
      to: 'salmanbadhon@gmail.com',
      subject: `Contact Form Submission from ${fname} ${lname}`,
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
    return {
      success: false,
      message: 'Form submission failed. Please try again later.',
    };
  }
}
