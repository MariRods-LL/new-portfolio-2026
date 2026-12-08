export async function verifyTurnstile(token) {

   if (typeof token !== "string" || !token.trim()) {
    return false;
}
    const response = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                secret: process.env.TURNSTILE_SECRET_KEY,
                response: token
            })
        }
    );

    if (!response.ok) {
        throw new Error("Falha na verificação do Turnstile.");
    }

    const resultado = await response.json();

    return resultado.success === true;
}