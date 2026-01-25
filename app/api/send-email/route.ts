import { Resend } from 'resend';
import { NextRequest } from 'next/server';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();
    const { name, email, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return Response.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate environment variables
    if (!process.env.RECEIVER_EMAIL || !process.env.SENDER_EMAIL) {
      return Response.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    const msg = {
      to: process.env.RECEIVER_EMAIL,
      from: process.env.SENDER_EMAIL,
      replyTo: email,
      subject: 'New Message via QRIDO',
      text: `
QRIDO Website Inquiry

Name: ${name}
Email: ${email}
Message: ${message}
      `,
      html: `
<strong>QRIDO Website Inquiry</strong>
<p><strong>Name:</strong> ${name}</p>
<p><strong>Email:</strong> ${email}</p>
<p><strong>Message:</strong> ${message}</p>
      `
    };

    const resend = new Resend(process.env.RESEND_API_KEY);
    const response = await resend.emails.send(msg);

    if (response.error) {
      console.error('Resend API Error:', response.error);
      return Response.json(
        { error: 'Failed to send email' },
        { status: 502 }
      );
    }

    return Response.json(
      { message: 'Email sent successfully', data: response },
      { status: 200 }
    );

  } catch (error) {
    console.error('Unhandled error in send-email POST:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
};
