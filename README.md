# FraudShield | Intelligent Fraud Detection Platform

FraudShield is a high-performance, AI-driven fraud monitoring and transaction analysis platform. It provides financial institutions and merchants with real-time insights into suspicious activity, leveraging GenAI for natural language explanations of flagged transactions.

## 🚀 Features

- **Real-time Dashboard**: Overview of platform health, transaction volume, and critical threat detection.
- **Transaction Monitoring**: A comprehensive stream of live transactions with detailed risk scoring and status tracking.
- **AI Fraud Analysis**: Powered by Google Gemini via Genkit, providing human-readable summaries of why specific transactions were flagged.
- **Critical Alerts**: High-priority security event management for rapid response to account takeovers and velocity attacks.
- **Fraud Analytics**: Deep-dive metrics on model precision, false positive rates, and system performance.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI/LLM**: [Genkit](https://github.com/firebase/genkit) with Google Gemini
- **Database/Auth**: [Firebase](https://firebase.google.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)

## 📂 Project Structure

- `src/app`: Next.js App Router pages and layouts.
- `src/components`: Reusable UI components (ShadCN and custom dashboard elements).
- `src/ai`: Genkit flow definitions and AI configurations.
- `src/hooks`: Custom React hooks for mobile detection and toast notifications.

## 🚦 Getting Started

1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Set up environment variables**: Ensure you have your Google AI / Gemini API keys configured.
4.  **Run the development server**:
    ```bash
    npm run dev
    ```
5.  **Open the dashboard**: Navigate to `http://localhost:9002` (or your configured port).

## 🛡️ Security

FraudShield is built with security first. All transaction data is monitored against established patterns of fraud, including Account Takeover (ATO), Velocity Attacks, and BIN attacks.