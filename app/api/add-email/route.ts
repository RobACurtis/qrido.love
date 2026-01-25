import { Resend } from 'resend';
import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const req = await request.json();
    const { email } = req;

    if (!email || typeof email !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Valid email is required' }),
        { status: 400 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const data = await resend.contacts.create({
      email: email,
      unsubscribed: false,
      audienceId: process.env.RESEND_AUDIENCE_ID,
    });

    // If Resend returns an error field, handle it (optional — depends on SDK behavior)
    if (data.error) {
      console.error('Resend API Error:', data.error);

      return new Response(
        JSON.stringify({ error: 'Failed to add contact', details: data.error }),
        { status: 502 } // Bad gateway — 3rd party service error
      );
    }

    return new Response(
      JSON.stringify({ message: 'Contact added successfully', data }),
      { status: 200 }
    );

  } catch (err) {
    console.error('Unhandled error in contact POST:', err);

    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500 }
    );
  }
}
