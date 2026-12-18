import 'server-only';

import { Resend } from 'resend';

interface Props {
  email: string;
  url: string;
}

export async function sendResetPasswordLink({ email, url }: Props) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (!apiKey || !from) {
    throw new Error('Resend environment variables are missing.');
  }

  const resend = new Resend(apiKey);

  const { data, error } = await resend.emails.send({
    from: `FeedlyPet <${from}>`,
    to: email,
    subject: 'Reset your FeedlyPet password',

    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; color: #192925;">
        <h1>Reset your password</h1>

        <p>We received a request to reset your FeedlyPet password.</p>
        <p>Click the button below to choose a new password.</p>

        <a
          href="${url}"
          style="display: inline-block; padding: 12px 24px; background-color: #8bc9a5; color: #192925; text-decoration: none; border-radius: 8px;"
        >
          Reset password
        </a>

        <p>If you did not request a password reset, you can ignore this email.</p>
      </div>
    `,

    text: `
      We received a request to reset your FeedlyPet password.

      Use this link to reset your password:
      ${url}

      If you did not request this, you can ignore this email.
    `,
  });

  if (error) {
    console.error('Resend email error:', error);
    throw new Error('Could not send password reset email.');
  }

  return data;
}
