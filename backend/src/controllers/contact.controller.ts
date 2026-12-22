import type { Request, Response } from "express";
import { z } from "zod";
import { sendEmail } from "../services/email.service.js";
import { verifyTurnstile } from "../services/turnstile.service.js";

const contactSchema = z.object({

    name: z.string()
        .trim()
        .min(2, "Informe seu nome")
        .max(100),

    email: z.string()
        .trim()
        .email("Informe um e-mail válido")
        .max(254)
        .transform(value => value.toLowerCase()),

    subject: z.string()
        .trim()
        .min(3, "Informe o assunto")
        .max(150),

    message: z.string()
        .trim()
        .min(10, "A mensagem deve ter pelo menos 10 caracteres")
        .max(5000)

});

interface ContactRequestBody {
    website?: unknown;
    turnstileToken?: unknown;
}

export async function sendContact(
    req: Request,
    res: Response
): Promise<Response> {
    const body = req.body as ContactRequestBody;

    // 1. Verificar Honeypot
    if (
        typeof body.website === "string" &&
        body.website.trim() !== ""
    ) {
        return res.status(200).json({
            sucesso: true,
            mensagem: "Mensagem enviada com sucesso!"
        });
    }

    // 2. Validar os campos
    const valid = contactSchema.safeParse(body);

    if (!valid.success) {
        return res.status(400).json({
            sucesso: false,
            mensagem: "Verifique os dados informados. - a mensagem devem ter pelo menos 10 caracteres",
            erros: valid.error.flatten().fieldErrors
        });
    }

    // 3. Verificar o Turnstile
    try {

        const captchaValid = await verifyTurnstile(
            typeof body.turnstileToken === "string" ? body.turnstileToken : ""
        );

        if (!captchaValid) {
            return res.status(403).json({
                sucesso: false,
                mensagem: "Verificação de segurança inválida."
            });
        }

    } catch (error) {

        console.error("Erro na verificação Turnstile:", error);

        return res.status(503).json({
            sucesso: false,
            mensagem: "Não foi possível verificar a segurança. Tente novamente."
        });

    }

    // 4. Enviar e-mail
    try {

        await sendEmail(valid.data);

        return res.status(200).json({
            sucesso: true,
            mensagem: "Mensagem enviada com sucesso!"
        });

    } catch (error) {

        console.error("Erro no envio:", error);

        return res.status(500).json({
            sucesso: false,
            mensagem: "Não foi possível enviar sua mensagem."
        });

    }

}
