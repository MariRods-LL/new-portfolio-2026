
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Service: send a new message email
export async function sendEmail({
    name,
    email,
    subject,
    message
}) {

    const { data, error } = await resend.emails.send({

        from: process.env.EMAIL_FROM,

        to: [process.env.CONTACT_EMAIL],

        replyTo: email,

        subject: `Contact from Portfolio: ${subject}`,

        text: `
A new message from your website.

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
        `

    });

    if (error) {
        throw new Error(`Erro ao enviar mensagem: ${error.message}`);
    }

    return data;
}
