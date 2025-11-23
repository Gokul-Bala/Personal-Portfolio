
"use server";

import { z } from "zod";
import { Resend } from "resend";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export async function submitContactForm(formData: FormData) {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid form data.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const { name, email, message } = parsed.data;

  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.log("Resend API key is not set. Skipping email sending. Form data:", parsed.data);
      return {
        success: true,
        message: "Thank you for your message! I'll get back to you soon. (Email sending is currently disabled).",
      };
    }

    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: "WebAura Contact Form <onboarding@resend.dev>",
      to: "Gokulradan003@gmail.com",
      subject: `New message from ${name}`,
      reply_to: email,
      html: `<p>You have a new message from your portfolio contact form.</p>
             <p><strong>Name:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Message:</strong></p>
             <p>${message}</p>`,
    });

    return {
      success: true,
      message: "Thank you for your message! I'll get back to you soon.",
    };
  } catch (error) {
    console.error("Error sending email:", error);
    return {
      success: false,
      message: "Sorry, something went wrong while sending your message. Please try again later.",
    };
  }
}
