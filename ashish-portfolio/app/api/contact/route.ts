import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
}

export async function POST(req: Request) {
  try {
    const body: ContactFormData = await req.json();

    const { name, email, company, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return Response.json(
        {
          success: false,
          error: "Name, email and message are required.",
        },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      replyTo: email,
      to: ["ashish02408@gmail.com"],
      subject: `Portfolio Contact - ${name}`,
      html: `
        <h2>New Portfolio Contact</h2>

        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || "N/A"}</p>

        <hr />

        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    if (error) {
      console.error("Resend Error:", error);

      return Response.json(
        {
          success: false,
          error: "Failed to send email.",
        },
        { status: 500 }
      );
    }

    return Response.json({
      success: true,
      emailId: data?.id,
    });
  } catch (error) {
    console.error("Contact API Error:", error);

    return Response.json(
      {
        success: false,
        error: "Internal server error.",
      },
      { status: 500 }
    );
  }
}