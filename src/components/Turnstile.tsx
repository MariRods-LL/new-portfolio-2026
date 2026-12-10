import { useEffect, useRef } from "react";

interface TurnstileProps {
    onVerify: (token: string) => void;
}

interface TurnstileApi {
    render: (container: HTMLElement, options: {
        sitekey: string;
        theme: "auto";
        callback: (token: string) => void;
        "expired-callback": () => void;
        "error-callback": () => void;
    }) => unknown;
    remove: (container: HTMLElement) => void;
}

declare global {
    interface Window {
        turnstile?: TurnstileApi;
    }
}

function Turnstile({ onVerify }: TurnstileProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;

        if (!siteKey) {
            return;
        }

        const script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;

        script.onload = () => {
            if (window.turnstile && containerRef.current) {
                window.turnstile.render(containerRef.current, {
                    sitekey: siteKey,
                    theme: "auto",
                    callback: (token: string) => onVerify(token),
                    "expired-callback": () => onVerify(""),
                    "error-callback": () => onVerify("")
                });
            }
        };

        document.head.appendChild(script);

        return () => {
            if (containerRef.current && window.turnstile) {
                window.turnstile.remove(containerRef.current);
            }
            script.remove();
        };
    }, [onVerify]);

    return <div ref={containerRef}></div>;
}

export default Turnstile;
