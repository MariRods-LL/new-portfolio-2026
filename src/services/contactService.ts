const API_URL = (import.meta.env.VITE_API_URL || "https://new-portfolio-2026-orf9.onrender.com").replace(/\/+$/, "");

export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
    website: string;
}

interface ContactResponse {
    sucesso: boolean;
    mensagem: string;
}

export async function sendContact(
    formData: ContactFormData,
    turnstileToken: string
): Promise<ContactResponse> {
    const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
            website: formData.website,
            turnstileToken
        })
    });

    const result = await response.json() as ContactResponse;

    if (!response.ok) {
        throw new Error(result.mensagem || "Erro ao enviar mensagem.");
    }

    return result;
}