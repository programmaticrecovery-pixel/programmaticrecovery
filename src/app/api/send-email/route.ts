
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY)

type EmailProps = {
  email: string,
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email }: EmailProps = body;
    if(email !== "" ) {
      await resend.emails.send({
        from: "Programmatic recovery <onboarding@resend.dev>",
        to: process.env.GMAIL_USER!,
        subject: `New email just dropped from Programmatice recovery ${email || "Anonymous"}`,
        text: `
  You received a new email:
  Email: ${email}
        `,
      });

        return NextResponse.json({success: true, message: 'Email submitted successfully!'}, {status: 201})
    }

    return NextResponse.json({success: false, message: 'Email required'}, {status: 400})
  } catch (err) {
    console.error(err);
    return NextResponse.json({success: false, message: 'Internal server error, please try again'}, {status: 500})
  }
}