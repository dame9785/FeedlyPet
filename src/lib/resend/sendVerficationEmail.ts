import 'server-only';

import { Resend } from 'resend';

interface SendVerificationEmailProps {
  to: string;
  url: string;
  name: string;
}

export async function sendVerificationEmail({ to, url, name }: SendVerificationEmailProps) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (!apiKey || !from) {
    throw new Error('Resend environment variables are missing.');
  }

  const resend = new Resend(apiKey);

  const { data, error } = await resend.emails.send({
    from,
    to,
    subject: 'Verify your FeedlyPet email address',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; color: #192925;">
        <h1 style="color: #315B45;">Welcome to FeedlyPet!</h1>

        <p>Hi ${name},</p>

        <p>Thanks for creating an account with FeedlyPet.</p>

        <p>Please verify your email address by clicking the button below.</p>

        <a
          href="${url}"
          style="display: inline-block; padding: 14px 24px; background-color: #8BC9A5; color: #101B19; text-decoration: none; border-radius: 8px; font-weight: bold;"
        >
          Verify email address
        </a>

        <p style="margin-top: 24px; font-size: 13px; color: #666;">
          This verification link expires in one hour.
        </p>

        <p style="font-size: 13px; color: #666;">
          If you did not create this account, you can ignore this email.
        </p>
      </div>
    `,
    text: `Hi ${name},\n\nWelcome to FeedlyPet! Verify your email address using this link:\n${url}\n\nThe link expires in one hour.`,
  });

  if (error) {
    console.error('Resend email error:', error);
    throw new Error('Could not send verification email.');
  }

  return data;
}
