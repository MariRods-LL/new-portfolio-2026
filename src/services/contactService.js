const API_URL = "http://localhost:3000";

export async function sendContact(formData) {

    const data = {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        website: formData.website,
        turnstileToken: turnstileToken
    };

    const response = await fetch(`${API_URL}/api/contact`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(data)

    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.menssage || "Erro ao enviar mensagem.");
    }

    return result;
}