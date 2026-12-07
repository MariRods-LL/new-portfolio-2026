import { z } from "zod";

import { sendEmail } from "../services/email.service.js";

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

export async function sendContact(req, res) {

    const valid = contactSchema.safeParse(req.body);
    
    if (
    typeof req.body.website === "string" &&
    req.body.website.trim() !== ""
) {
    return res.status(200).json({
        sucesso: true,
        mensagem: "Mensagem enviada com sucesso!"
    });
}

    if (!valid.success) {

        return res.status(400).json({
            sucesso: false,
            mensagem: "Verifique os dados informados.",
            erros: valid.error.flatten().fieldErrors
        });

    }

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