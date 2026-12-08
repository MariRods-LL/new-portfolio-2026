import './Sections.css'
import Turnstile from "../components/Turnstile.jsx";
import { useState } from 'react';
import { sendContact } from "../services/contactService"; // Add service
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
function Contact() {
const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: ""
});
    const [turnstileToken, setTurnstileToken] = useState("");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    };

  async function handleSubmit(e) {

    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {

        const result = await sendContact(formData);

        setStatus(result.mensagem);

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });

    } catch (error) {

        setStatus(error.message);

    } finally {

        setLoading(false);

    }

}
    return (
        <section id="contato">

            <h2>Entre em contato</h2>

      

    <form id="contact-form" onSubmit={handleSubmit}>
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
        type="subject"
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
    value={formData.website || ""}
    onChange={handleChange}
    tabIndex="-1"
    autoComplete="off"
    aria-hidden="true"
    className="honeypot"
/>
 <Turnstile onVerify={setTurnstileToken} />
      <button id="button-sent" type="submit" disabled={loading}> {loading ? "Enviando..." : "Enviar"}
</button>
{status && (
    <p className="contact-status">
        {status}
    </p>
)}
    </form>
    <h3 className="contact-heading">Me acompanhe nas redes sociais!</h3>
    <div className="contact-social">
      <a href="https://www.linkedin.com/in/marianna-pereira-rodrigues-707769281" target="_blank" rel="noopener noreferrer"><FaLinkedin size={32} /></a>
      <a href="https://github.com/MariRods-LL" target="_blank" rel="noopener noreferrer"><FaGithub size={32} /></a>
    </div>
  </section>
);

}
export default Contact;