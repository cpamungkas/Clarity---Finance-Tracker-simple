# Clarity

A minimalist personal finance tracker designed for clarity and ease of use, focusing on a clean and visually appealing interface.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/cpamungkas/Clarity---Finance-Tracker-simple)

Clarity is a minimalist personal finance tracker designed with a focus on simplicity, visual elegance, and an effortless user experience. Built as a single-page application, it allows users to track their income and expenses without the complexity of traditional finance apps. The entire design philosophy is 'less is more', using generous white space, a limited and calming color palette, and fluid animations to create a serene and focused environment for managing personal finances.

## ✨ Key Features

*   **Minimalist Dashboard:** A single, comprehensive view displaying all your financial information.
*   **Key Metrics:** Instantly see your current balance, total income, and total expenses.
*   **Transaction History:** A clean, readable list of your most recent transactions.
*   **Spending Insights:** A simple visual chart breaks down your spending by category.
*   **Effortless Data Entry:** Add new transactions through a sleek, non-intrusive interface.
*   **Client-Side Storage:** All data is securely stored in your browser's local storage, ensuring privacy and speed.
*   **Responsive Design:** A flawless experience across all device sizes, from mobile to desktop.

## 🛠️ Technology Stack

*   **Framework:** React (Vite)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS
*   **UI Components:** shadcn/ui
*   **State Management:** Zustand
*   **Forms:** React Hook Form & Zod
*   **Animations:** Framer Motion
*   **Charts:** Recharts
*   **Icons:** Lucide React
*   **Deployment:** Cloudflare Workers & Pages

## 🚀 Getting Started

Follow these instructions to get a local copy up and running for development and testing purposes.

### Prerequisites

You need to have [Bun](https://bun.sh/) installed on your machine.

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/clarity_finance_tracker.git
    ```
2.  **Navigate to the project directory:**
    ```sh
    cd clarity_finance_tracker
    ```
3.  **Install dependencies:**
    ```sh
    bun install
    ```
4.  **Run the development server:**
    ```sh
    bun dev
    ```
    The application will be available at `http://localhost:3000` (or another port if 3000 is in use).

## 💻 Development

*   **State Management:** Application state is managed by Zustand. The main store, which includes the list of transactions, is defined and persisted to `localStorage`.
*   **Components:** The UI is built using shadcn/ui components. Custom components are located in the `src/components` directory.
*   **Styling:** Custom styles and theme variables are defined in `src/index.css` and `tailwind.config.js`.
*   **Linting:** To check for code quality and style issues, run:
    ```sh
    bun lint
    ```

## ☁️ Deployment

This project is optimized for deployment on the Cloudflare network.

### Deploy with Wrangler CLI

1.  **Login to Cloudflare:**
    ```sh
    bunx wrangler login
    ```
2.  **Build the project:**
    ```sh
    bun build
    ```
3.  **Deploy the application:**
    ```sh
    bun deploy
    ```
    This command will build the application and deploy it to your Cloudflare account.

### Deploy with the Deploy Button

Click the button below to deploy this project directly to your Cloudflare account.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/cpamungkas/Clarity---Finance-Tracker-simple)