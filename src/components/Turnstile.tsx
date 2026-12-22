
import { useEffect, useRef } from "react";

interface TurnstileProps {
    onVerify: (token: string) => void;
}

interface TurnstileApi {
    render: (
        container: HTMLElement,
        options: {
            sitekey: string;
            theme: "auto";
            callback: (token: string) => void;
            "expired-callback": () => void;
            "error-callback": () => void;
        }
    ) => string;

    remove: (widgetId: string) => void;
}

declare global {
    interface Window {
        turnstile?: TurnstileApi;
    }
}

function Turnstile({ onVerify }: TurnstileProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

        console.log(
            "[Turnstile] Site Key configurada:",
            Boolean(siteKey)
        );

        if (!siteKey) {
            console.error("[Turnstile] Site Key não encontrada.");
            return;
        }

        let cancelled = false;
        let widgetId: string | undefined;
        let script: HTMLScriptElement | null = null;

        const renderWidget = () => {
            if (
                cancelled ||
                !containerRef.current ||
                !window.turnstile
            ) {
                return;
            }

            try {
                widgetId = window.turnstile.render(
                    containerRef.current,
                    {
                        sitekey: siteKey,
                        theme: "auto",

                        callback: (token) => {
                            console.log("[Turnstile] Verificação concluída.");
                            onVerify(token);
                        },

                        "expired-callback": () => {
                            console.warn("[Turnstile] Token expirado.");
                            onVerify("");
                        },

                        "error-callback": () => {
                            console.error("[Turnstile] Erro na verificação.");
                            onVerify("");
                        }
                    }
                );

                console.log("[Turnstile] Widget criado:", widgetId);

            } catch (error) {
                console.error(
                    "[Turnstile] Falha ao renderizar:",
                    error
                );
            }
        };

        const handleScriptLoad = () => {
            renderWidget();
        };

        const handleScriptError = () => {
            console.error("[Turnstile] Falha ao carregar o script.");
        };

        if (window.turnstile?.render) {
            renderWidget();
        } else {
            const scriptUrl =
                "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

            script = document.querySelector(
                'script[src*="challenges.cloudflare.com/turnstile"]'
            );

            if (!script) {
                script = document.createElement("script");
                script.src = scriptUrl;
                script.async = true;
                script.defer = true;
                document.head.appendChild(script);
            }

            script.addEventListener("load", handleScriptLoad);
            script.addEventListener("error", handleScriptError);
        }

        return () => {
            cancelled = true;

            if (script) {
                script.removeEventListener("load", handleScriptLoad);
                script.removeEventListener("error", handleScriptError);
            }

            if (widgetId && window.turnstile) {
                window.turnstile.remove(widgetId);
            }
        };
    }, [onVerify]);

    return (
        <div
            ref={containerRef}
            className="turnstile-container"
        />
    );
}

export default Turnstile;
