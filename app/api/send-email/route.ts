import { Resend } from 'resend';
import { NextResponse } from 'next/server';

// Use your Resend API key from environment variable
const resend = new Resend(process.env.RESEND_API_KEY || 're_DVqc83Ma_JRpyAf1A8T9o5JEmw3RW1N3j');

export async function POST(request: Request) {
  try {
    const { name, email, company, service, message } = await request.json();

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    // Send email to your company (using your verified Resend email as sender)
    const { data, error } = await resend.emails.send({
      from: 'Prospixel Digital <onboarding@resend.dev>',  // Using Resend's default verified sender
      to: ['obenggyanp@gmail.com'],  // Send to your personal email for now
      replyTo: email,  // So you can reply directly to the customer
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #2563EB, #06B6D4); color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #2563EB; }
            .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>New Contact Form Submission</h2>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">Name:</div>
                <div>${name}</div>
              </div>
              <div class="field">
                <div class="label">Email:</div>
                <div>${email}</div>
              </div>
              ${company ? `
              <div class="field">
                <div class="label">Company:</div>
                <div>${company}</div>
              </div>
              ` : ''}
              ${service ? `
              <div class="field">
                <div class="label">Service Interested In:</div>
                <div>${service}</div>
              </div>
              ` : ''}
              <div class="field">
                <div class="label">Message:</div>
                <div>${message.replace(/\n/g, '<br/>')}</div>
              </div>
            </div>
            <div class="footer">
              <p>This message was sent from the Prospixel Digital contact form.</p>
              <p>Reply directly to this email to respond to ${name}.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Send auto-reply to the user (using Resend's default sender)
    await resend.emails.send({
      from: 'Prospixel Digital <onboarding@resend.dev>',
      to: [email],
      subject: 'Thank you for contacting Prospixel Digital',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #2563EB, #06B6D4); color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>Thank You for Contacting Prospixel Digital!</h2>
            </div>
            <div class="content">
              <p>Dear ${name},</p>
              <p>Thank you for reaching out to Prospixel Digital. We have received your message and one of our team members will get back to you within one business day.</p>
              <p>Here's a summary of your message:</p>
              <hr/>
              <p><strong>Subject:</strong> ${service || 'General Inquiry'}</p>
              <p><strong>Message:</strong></p>
              <p>${message.replace(/\n/g, '<br/>')}</p>
              <hr/>
              <p>In the meantime, feel free to:</p>
              <ul>
                <li>Visit our website to learn more about our services</li>
                <li>Connect with us on social media</li>
                <li>Chat with us on WhatsApp for immediate assistance</li>
              </ul>
              <p>Best regards,<br/>
              <strong>The Prospixel Digital Team</strong></p>
            </div>
            <div class="footer">
              <p>© 2025 Prospixel Digital. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}