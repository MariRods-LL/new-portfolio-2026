import './Sections.css'
import Turnstile from "../components/Turnstile";
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { sendContact } from "../services/contactService";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
    website: string;
}

const emptyForm: ContactFormData = {
    name: "",
    email: "",
    subject: "",
    message: "",
    website: ""
};

function Contact() {
    const [formData, setFormData] = useState<ContactFormData>(emptyForm);
    const [turnstileToken, setTurnstileToken] = useState("");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setFormData((previous) => ({ ...previous, [name]: value }));
    };

    async function submitForm(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!turnstileToken) {
            setStatus("Conclua a verificação de segurança.");
            return;
        }

        setLoading(true);
        setStatus("");

        try {
            const result = await sendContact(formData, turnstileToken);
            setStatus(result.mensagem);
            setFormData({ ...emptyForm });
        } catch (error) {
            setStatus(error instanceof Error ? error.message : "Não foi possível enviar a mensagem.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <section id="contato">
            <h2>Entre em contato!</h2>

            <form id="contact-form" onSubmit={submitForm}>
                <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Nome Completo"
                    style={{ width: "239px" }}
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Email"
                    style={{ width: "239px" }}
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="Assunto"
                    style={{ width: "239px" }}
                    value={formData.subject}
                    onChange={handleChange}
                    required
                />
                <textarea
                    id="message"
                    name="message"
                    placeholder="Mensagem"
                    rows={5}
                    style={{ width: "239px", height: "131px" }}
                    value={formData.message}
                    onChange={handleChange}
                    required
                />
                <input type="hidden" name="_template" value="table" />
                <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="honeypot"
                />
                
                <Turnstile onVerify={setTurnstileToken} />
                <button id="button-sent" type="submit" disabled={loading || !turnstileToken}>
                    {loading ? "Enviando..." : "Enviar"}
                </button>
                {status && <p className="contact-status">{status}</p>}
            </form>
            <h3 className="contact-heading">Me siga para futuros projetos!</h3>
            <div className="contact-social">
                <a href="https://www.linkedin.com/in/marianna-pereira-rodrigues-707769281" target="_blank" rel="noopener noreferrer"><FaLinkedin size={32} /></a>
                <a href="https://github.com/MariRods-LL" target="_blank" rel="noopener noreferrer"><FaGithub size={32} /></a>
            </div>
        </section>
    );
}
export default Contact;