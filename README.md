# 💻 Meu Portfólio | My Portfolio

**Português** · [English](#english-version)

---

![1796754943454](image/README/1796754943454.png)

*(imagem do projeto em desenvolvimento / image of the project in development)*

# 🇧🇷 Versão em Português

## Sobre o projeto

Portfólio pessoal desenvolvido para apresentar meus projetos, habilidades, certificados e experiências na área de desenvolvimento de software.

O projeto utiliza **React.js** no Front-end e **Node.js com Express** no Back-end, incluindo uma API para recebimento de mensagens através de um formulário de contato integrado ao serviço de e-mail Resend.

(Aviso:  Esse projeto segue em desenvolvimento)

---

## Tecnologias utilizadas

### Front-end

- React.js — Construção da interface.
- Vite — Ambiente de desenvolvimento e build.
- JavaScript — Lógica e funcionalidades.
- Fetch API — Comunicação com o Back-end.

### Back-end

- Node.js — Ambiente de execução JavaScript.
- Express.js — Construção da API REST.
- Resend — Serviço de envio de e-mails.
- Zod — Validação dos dados recebidos.
- CORS — Controle de acesso entre origens.
- Dotenv — Gerenciamento de variáveis de ambiente.
- Express Rate Limit — Limitação de requisições.

### Segurança

- Honeypot — Identificação de bots.
- Cloudflare Turnstile — Verificação antispam.

---

## Sobre Autor

Desenvolvido como projeto pessoal de portfólio e evolução profissional na área de Desenvolvimento de Sistemas.

**Objetivo:** demonstrar conhecimentos em desenvolvimento Front-end, Back-end, integração de APIs, organização de projetos e boas práticas de programação.

## Deploy

- O front-end é compilado e publicado no GitHub Pages pelo workflow em `.github/workflows/deploy.yml`.
- O backend é configurado no Render pelo `render.yaml`, usando `backend/` como diretório raiz e os comandos `npm ci && npm run build` e `npm start`.
- Configure no Render os valores de `RESEND_API_KEY`, `CONTACT_EMAIL`, `EMAIL_FROM` e `TURNSTILE_SECRET_KEY`. O blueprint define `FRONTEND_URL` como a origem do GitHub Pages.
- Configure a variável de Actions `VITE_TURNSTILE_SITE_KEY` com a chave pública do site no Cloudflare Turnstile. O workflow já aponta o formulário para a API Render.
- Para desenvolvimento local, copie `.env.example` para `.env` e ajuste as chaves necessárias. O `.env.example` configura `VITE_API_URL` como `http://localhost:3000`; sem essa variável, o frontend usa a API do Render.

---

# 🇺🇸 English Version

## About the Project

Personal portfolio developed to showcase my projects, technical skills, certificates, and experience in software development.

The project uses **React.js** on the Front-end and **Node.js with Express** on the Back-end, including a REST API for receiving contact messages through a form integrated with the Resend email service.

(Notice: This project is still under development)

---

## Technologies Used

### Front-end

- React.js — User interface development.
- Vite — Development environment and build tool.
- JavaScript — Application logic and functionality.
- Fetch API — Communication with the Back-end.

### Back-end

- Node.js — JavaScript runtime environment.
- Express.js — REST API development.
- Resend — Email delivery service.
- Zod — Data validation.
- CORS — Cross-Origin Resource Sharing configuration.
- Dotenv — Environment variable management.
- Express Rate Limit — Request rate limiting.

### Security

- Honeypot — Automated bot detection.
- Cloudflare Turnstile — Anti-spam verification.

---

## About Author

Developed as a personal portfolio project and as part of my professional growth in Software Development.

**Project Goal:** demonstrate knowledge of Front-end and Back-end development, API integration, project organization, and software development best practices.

## Deployment

- The front end is built and published to GitHub Pages by `.github/workflows/deploy.yml`.
- The backend is configured on Render through `render.yaml`, using `backend/` as its root directory and `npm ci && npm run build` / `npm start` as its commands.
- Set `RESEND_API_KEY`, `CONTACT_EMAIL`, `EMAIL_FROM`, and `TURNSTILE_SECRET_KEY` in Render. The blueprint sets `FRONTEND_URL` to the GitHub Pages origin.
- Set the `VITE_TURNSTILE_SITE_KEY` Actions variable to the Cloudflare Turnstile public site key. The workflow points the contact form to the Render API.
- For local development, copy `.env.example` to `.env` and set the required keys. `.env.example` sets `VITE_API_URL` to `http://localhost:3000`; without that variable, the frontend uses the Render API.
