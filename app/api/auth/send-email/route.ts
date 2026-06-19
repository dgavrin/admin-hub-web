import { NextRequest, NextResponse } from 'next/server';
import * as nodemailer from 'nodemailer';

type SendEmailRequest = NextRequest & {
  body: {
    email: string;
    verificationUrl: string;
  };
};

export async function POST(request: SendEmailRequest) {
  const { email, verificationUrl } = await request.json();

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
  const mail = {
    from: `"${process.env.MAIL_FROM_NAME}" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: 'Verify your email',
    html: `
      <p>Welcome to Admin Hub.</p>
      <p>Please verify your email by clicking the link below:</p>
      <p><a href="${verificationUrl}">${verificationUrl}</a></p>
    `,
    text: `Verify your email: ${verificationUrl}`,
  };

  try {
    await transporter.sendMail(mail);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
