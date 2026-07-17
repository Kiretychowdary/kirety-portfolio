import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getResendClient } from "@/lib/resend";
import { contactSchema } from "@/lib/validations/contact";
import { ContactNotification } from "@/emails/ContactNotification";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 }
    );
  }

  // Honeypot: real users never fill this in.
  if (parsed.data.company) {
    return NextResponse.json({ success: true });
  }

  const { name, email, subject, message } = parsed.data;

  let submissionId: string | null = null;
  try {
    const submission = await prisma.contactSubmission.create({
      data: { name, email, subject: subject || undefined, message },
    });
    submissionId = submission.id;
  } catch (error) {
    console.error("Failed to save contact submission", error);
  }

  const resend = getResendClient();
  const ownerEmail = process.env.OWNER_EMAIL;

  if (!resend || !ownerEmail) {
    return NextResponse.json(
      { error: "Email delivery isn't configured yet, but your message was saved." },
      { status: 202 }
    );
  }

  try {
    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: ownerEmail,
      replyTo: email,
      subject: subject || `New message from ${name}`,
      react: ContactNotification({ name, email, subject, message }),
    });

    if (submissionId) {
      await prisma.contactSubmission
        .update({ where: { id: submissionId }, data: { emailedOk: true } })
        .catch(() => {});
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to send contact email", error);
    return NextResponse.json(
      { error: "Could not send email right now. Please try again shortly." },
      { status: 500 }
    );
  }
}
