

import { NextResponse } from "next/server";
import { Resend } from "resend";


type ContactProps = {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
    message: string;
    way?: string;
}
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { firstName, lastName, email, phoneNumber, message, way }: ContactProps = body;

        if(firstName !== "" && lastName !== "" && email !== "" && message !== "") {
            await resend.emails.send({
                from: "Programmatic recovery contact <onboarding@resend.dev>",
                to: process.env.GMAIL_USER!,
                subject: "New Contact Form Submission",
                text: `
                New contact form submission:

                First Name: ${firstName}
                Last Name: ${lastName}
                Email: ${email}
                Phone Number: ${phoneNumber || 'N/A'}
                Message: ${message}
                Contact me through: ${way || 'N/A'}
                `
            })

            return NextResponse.json({
                success: true,
                message: "Your message has been sent successfully!"
            }, {status: 200})
        }

        return NextResponse.json({
            success: false,
            message: "Please fill in all required fields."
        }, {status: 400
        })
    } catch (err) {
        if(err instanceof Error) {
            console.error('Error sending contact form email:', err.message);
            return NextResponse.json({
                success: false,
                message: "There was an error sending your message. Please try again later."
            }, {status: 500})
        }
    }
}