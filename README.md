# 💻 Meu Portfólio | My Portfolio

**Português** · [English](#english-version)

---

![1796670697088](image/README/1796670697088.png)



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

## ⚙️ Instalação e configuração

### 1. Pré-requisitos

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

### 2. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
cd new-portfolio
```

### 3. Instalar dependências do Front-end

```bash
npm install
```

### 4. Instalar dependências do Back-end

```bash
cd backend
npm install
```

Caso esteja configurando o Back-end do zero:

```bash
npm install express cors dotenv resend zod express-rate-limit
npm install -D nodemon
```

### 5. Configurar variáveis de ambiente

Crie um arquivo `.env` dentro da pasta `backend/`:

```env
PORT=3000
FRONTEND_URL=http://localhost:5173

RESEND_API_KEY=sua_chave_resend
CONTACT_EMAIL=seu_email@exemplo.com
EMAIL_FROM=Portfolio <onboarding@resend.dev>

TURNSTILE_SECRET_KEY=sua_chave_cloudflare
```

**Importante:**

- Configure sua chave de API no painel do Resend.
- A configuração do Turnstile deve ser realizada quando sua integração estiver concluída.

O Front-end e o Back-end possuem servidores independentes.

**Terminal 1 — Front-end**

Na raiz do projeto:

```bash
npm run dev
```

Acesse:

```text
http://localhost:5173
```

**Terminal 2 — Back-end**

Dentro da pasta `backend/`:

```bash
npm run dev
```

API disponível em:

```text
http://localhost:3000
```

## 👩‍💻 Autora

Desenvolvido como projeto pessoal de portfólio e evolução profissional na área de Desenvolvimento de Sistemas.

**Objetivo:** demonstrar conhecimentos em desenvolvimento Front-end, Back-end, integração de APIs, organização de projetos e boas práticas de programação.

---

# 🇺🇸 English Version

## About the Project

Personal portfolio developed to showcase my projects, technical skills, certificates, and experience in software development.

The project uses **React.js** on the Front-end and **Node.js with Express** on the Back-end, including a REST API for receiving contact messages through a form integrated with the Resend email service.

(Notice: This project is still under development)(Notice: This project is still under development)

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

## ⚙️ Installation and Configuration

### 1. Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

### 2. Clone the Repository

```bash
git clone REPOSITORY_URL
cd new-portfolio
```

### 3. Install Front-end Dependencies

From the project root directory:

```bash
npm install
```

### 4. Install Back-end Dependencies

Navigate to the Back-end directory:

```bash
cd backend
npm install
```

To install the Back-end dependencies from scratch:

```bash
npm install express cors dotenv resend zod express-rate-limit
npm install -D nodemon
```

### 5. Environment Variables

Create a `.env` file inside the `backend/` directory:

```env
PORT=3000
FRONTEND_URL=http://localhost:5173

RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=your_email@example.com
EMAIL_FROM=Portfolio <onboarding@resend.dev>

TURNSTILE_SECRET_KEY=your_cloudflare_secret_key
```

**Important:**

- Configure your API key in the Resend dashboard.
- Use an authorized sender email address.
- Keep secret keys exclusively on the Back-end.
- Never upload your `.env` file to GitHub.
- Configure Turnstile when its integration is completed.

## ▶️ Running the Project

The Front-end and Back-end run on separate development servers.

**Terminal 1 — Front-end**

From the project root:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

**Terminal 2 — Back-end**

Inside the `backend/` directory:

```bash
npm run dev
```

API available at:

```text
http://localhost:3000
```

## 👩‍💻 Author

Developed as a personal portfolio project and as part of my professional growth in Software Development.

**Project Goal:** demonstrate knowledge of Front-end and Back-end development, API integration, project organization, and software development best practices.
