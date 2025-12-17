import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const from = process.env.RESEND_FROM_EMAIL as string;

export type EmailProps = {
  to: string;
  subject: string;
  html: string;
}

export const sendEmail = async ({ to, subject, html }: EmailProps) => {
  await resend.emails.send({
    from,
    to,
    subject,
    html,
  });
}