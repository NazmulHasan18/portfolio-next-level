// app/api/contact/route.ts

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, message, subject } = await req.json();
    console.log("Received contact form submission:", { name, email, message, subject });
    const data = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: "nazmul182218@gmail.com",
      subject,
      replyTo: email,
      html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h2 style="margin-bottom: 20px;">📩 New Contact Form Submission</h2>

      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>

      <hr style="margin: 20px 0;" />

      <h3>Message</h3>
      <p style="white-space: pre-wrap;">${message}</p>

      <hr style="margin: 20px 0;" />

      <p style="font-size: 12px; color: #666;">
        This email was sent from your portfolio contact form.
      </p>
    </div>
  `,
    });
    if (data.error) {
      console.log("Email sent successfully", data);
      throw new Error(data.error.message);
    }
    return Response.json({ success: true });
  } catch (error) {
    console.log(error);
    throw new Error("Failed to send email");
  }
}
