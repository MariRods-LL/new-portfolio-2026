
import { useEffect, useRef } from "react";

function Turnstile({ onVerify }) {

    const containerRef = useRef(null);

    useEffect(() => {

        const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

        const script = document.createElement("script");

        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;

        script.onload = () => {

            if (window.turnstile && containerRef.current) {

                window.turnstile.render(containerRef.current, {

                    sitekey: siteKey,

                    theme: "auto",

                    callback: (token) => {
                        onVerify(token);
                    },

                    "expired-callback": () => {
                        onVerify("");
                    },

                    "error-callback": () => {
                        onVerify("");
                    }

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
