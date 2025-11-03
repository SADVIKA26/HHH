# HelpHive - Community Help Exchange

A modern, AI-powered startup website for HelpHive - a community help exchange platform that connects people with trusted local helpers through AI-driven matching.

## 🌟 About HelpHive

HelpHive is an AI-driven trust network that helps people find reliable local help — whether it's borrowing tools, learning a skill, getting emotional support, or offering time and kindness. It transforms the idea of neighbors helping neighbors into a verified, digital community ecosystem.

## 🚀 Features

- **Verified Local Pods** - Neighborhood-based, AI-verified micro-communities for safe local interactions
- **Mutual Connections** - Connect through trusted friends-of-friends
- **Skills Profile** - Showcase your expertise or the help you need
- **Vouching History** - Transparent, blockchain-like trust record showing endorsements
- **Kindness Credits** - Gamified reputation score rewarding helpful actions
- **Smart Matching AI** - Intelligently connects requests and offers based on skills, proximity, and trust levels
- **AI Chatbot Assistant** - Guides users through onboarding, verification, and community interactions

## 🛠️ Tech Stack

- **React** - Frontend library for building user interfaces
- **Vite** - Next-generation frontend tooling
- **React Router** - Declarative routing for React
- **Styled Components** - Visual primitives for the component age
- **Framer Motion** - Production-ready motion library for React

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/helphive.git
   ```

2. Navigate to the project directory:
   ```bash
   cd helphive
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## ▶️ Running the Application

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── HowItWorks.jsx
│   ├── Features.jsx
│   ├── Pods.jsx
│   ├── Testimonials.jsx
│   ├── ChatbotDemo.jsx
│   ├── Impact.jsx
│   ├── About.jsx
│   ├── Footer.jsx
│   └── FloatingChatbot.jsx
├── App.jsx
└── main.jsx
```

## 🎨 Design & Aesthetic

- Clean, community-driven design — modern yet warm
- Color palette: teal, cream, and soft blue tones
- Rounded cards, smooth animations, and people-centric illustrations
- Minimal navigation bar with: Home | Features | Pods | AI Chatbot | Impact | About | Join Now
- Floating chatbot icon (bottom-right)

## 🧠 Core AI Features

1. **Verified Local Pods** - neighborhood-based, AI-verified micro-communities
2. **Mutual Connections** - connect through trusted friends-of-friends
3. **Skills Profile** - showcase your expertise or the help you need
4. **Vouching History** - transparent trust record showing endorsements
5. **Kindness Credits** - gamified reputation score rewarding helpful actions
6. **Smart Matching AI** - connects requests and offers based on skills, proximity, and trust
7. **AI Chatbot Assistant** - guides users through onboarding and community interactions

## 📞 Contact

For more information, please contact the HelpHive team at info@helphive.com.

---

## 🧪 Local dev — OTP / Email setup & testing

This project includes a small Express auth server used to send and verify OTPs. By default the server runs in "dev mode" and will return the OTP in the API response (so you can test without an email provider). You can enable real email delivery with SendGrid or any SMTP provider (Mailgun, SES SMTP, etc.).

1) Install dependencies (already required for frontend):

```powershell
npm install
```

2) Start the frontend dev server (Vite):

```powershell
npm run dev
```

3) Start the auth server (in a separate terminal):

```powershell
npm run server
```

4) (Optional) Configure a real email provider:

- SendGrid (recommended):

   - Set these environment variables (PowerShell example):

      ```powershell
      $env:SENDGRID_API_KEY = 'SG_xxx'
      $env:SENDGRID_FROM = 'no-reply@yourdomain.com'
      npm run server
      ```

- SMTP (Mailgun / SES SMTP):

   - Set these environment variables:

      ```powershell
      $env:SMTP_HOST = 'smtp.mailgun.org'
      $env:SMTP_PORT = '587'
      $env:SMTP_USER = 'postmaster@...' 
      $env:SMTP_PASS = 'smtp-password'
      $env:SMTP_FROM = 'no-reply@yourdomain.com'
      npm run server
      ```

5) Frontend -> Backend connection

- By default the frontend calls `http://localhost:4000`. To change it, create a Vite env file at project root named `.env` or `.env.local` and set:

```text
VITE_API_BASE=http://localhost:4000
```

6) Test the flow in your browser

- Open the app: `http://localhost:5177/` (or port shown by Vite).
- Click "Join Now" or "Join Your Local Pod" → you will be navigated to `/signup`.
- Enter an email and click "Send OTP".
   - In dev (no provider configured) the API response includes the OTP and the UI displays it.
   - If SendGrid/SMTP is configured, you'll receive the OTP by email.
- Enter the OTP and click "Verify & Continue" → you'll be taken to Profile Setup and then Dashboard after saving.

Notes & security
- OTPs are stored in-memory on the auth server (suitable only for dev). For production, use a persisted store (Redis) and rate-limiting.
- Do not store plaintext passwords in production. Use server-side hashing and secure sessions or JWTs.
- Keep provider credentials secret (use environment variables, never commit to git).

If you want, I can add a small `.env.example` file and a short script to run both servers together for local dev.

I've added:

- `.env.example` — recommended environment variables for the auth server and frontend (SendGrid/SMTP examples included).
- `scripts/start-dev.ps1` — PowerShell script to start the auth server in a background process and run Vite in the current console.
- `scripts/start-dev.sh` — Bash script to start the auth server in the background and run Vite in the foreground (Unix/macOS).