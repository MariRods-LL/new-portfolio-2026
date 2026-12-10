import { Resend } from "resend";

interface EmailPayload {
    name: string;
    email: string;
    subject: string;
    message: string;
}

function requiredEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Variável de ambiente obrigatória ausente: ${name}`);
    }
    return value;
}

// Service: send a new message email
export async function sendEmail({ name, email, subject, message }: EmailPayload) {
    const resend = new Resend(requiredEnv("RESEND_API_KEY"));

    const { data, error } = await resend.emails.send({

        from: requiredEnv("EMAIL_FROM"),

        to: [requiredEnv("CONTACT_EMAIL")],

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
