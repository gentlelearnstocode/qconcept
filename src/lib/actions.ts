'use server';

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const subject = formData.get('subject') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !message) {
    return { error: 'Please fill in all required fields.' };
  }

  try {
    const { error } = await resend.emails.send({
      from: 'qConcept <onboarding@resend.dev>',
      to: [process.env.CONTACT_EMAIL || 'delivered@resend.dev'],
      subject: `New Contact Form: ${subject || 'No Subject'}`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    if (error) {
      console.error('Resend error:', error);
      return { error: 'Failed to send email. Please try again later.' };
    }

    return { success: true };
  } catch (err) {
    console.error('Server action error:', err);
    return { error: 'Something went wrong. Please try again later.' };
  }
}
