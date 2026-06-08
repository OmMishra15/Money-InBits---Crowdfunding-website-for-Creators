
[![Next.js Framework](https://img.shields.io/badge/Next.js-15+-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![MongoDB Database](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Razorpay Gateway](https://img.shields.io/badge/Razorpay-v1.0-528FF0?style=for-the-badge&logo=razorpay&logoColor=white)](https://razorpay.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![NextAuth Security](https://img.shields.io/badge/Next__Auth-v4.0-B11414?style=for-the-badge&logo=nextauth&logoColor=white)](https://next-auth.js.org/)

**Money-In-Bits** is a full-stack, responsive and production-grade crowdfunding ecosystem built using Next.js. The platform empowers digital creators to easily establish public profiles, interact with fans via automated animated triggers, track real-time donation metrics, and receive secure micro-payments natively through the Razorpay API gateway.

---

## 🚀 Core Platform Features

- **🌐 Personalized Creator Portals** A Creator portfolio where the Payment Method and The supporters Learderboard is present with the personlaized Banner and Profile picture. For Payment, Razorpay's Payment Gateway is used.  Invalid handles automatically serve optimized 404 pages using the native `notFound()` utility.
  
- **💳 End-to-End Secure Razorpay Integration** Fully Automated Payment Gateway Using Razorpay Integration working on the Test mode for Development Purposes. Throught Razorpay, Validating Payment Signatures and whole Payment method becomes secure. 

- **🔒 Advanced Session Synchronization & Profile Validation** A Responsive Dashboard for the Creators where they can Create their Personalized Profile.

- **✨ Responsive Mobile-First Design & Micro-Animations** Using Tailwind , The app is responsive for every type of device to provide seamless User experience.
Custom `react-toastify` popups, and high-performance `LordIcon` components used for Beauitiful User Interface

---

## 🛠️ Technology Stack Architecture

- **Framework**: Next.js 16.2.6 (App Router)
- **Library**: React 19.2.4
- **Database**: MongoDB Driver 7.2.0 (Native Connection Engine) managed through Mongoose
- **Styling**: Tailwind CSS v4.0.0 & PostCSS
- **Feedback Alerts**: React-Toastify 11.1.0
- **Payment API:** Razorpay Node Core SDK

---

## 🔧 Local Workspace Installation & Environmental Configuration

### Prerequisites

Ensure your local development computer has the following tools installed globally:

* **Node.js:** `v18.x` or higher
* **NPM:** `v9.x` or higher
* **MongoDB:** A live connection string pointing to a MongoDB Atlas cluster or a local community database daemon.

### 1. Repository Setup & Dependency Installation

Clone the repository using Git and navigate to the project directory to install all required structural packages:

```bash
git clone https://github.com/OmMishra15/Money-InBits---Crowdfunding-website-for-Creators.git

cd Money-InBits---Crowdfunding-website-for-Creators
npm install

```

### 2. Environmental Keys Integration (`.env.local`)

Create a new configuration file named `.env.local` inside the root directory of the repository and add the following keys. Fill in the values with your credentials from NextAuth, GitHub Developers Portal, MongoDB Atlas, and Razorpay Dashboard:

```env
# Database Anchors
MONGODB_URI="your_mongodb_atlas_connection_string"

# NextAuth Core Strategy Keys
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your_cryptographically_secure_random_hash_string"

# GitHub App Identity Provider OAuth Credentials
GITHUB_ID="your_github_oauth_application_client_id"
GITHUB_SECRET="your_github_oauth_application_client_secret"

# Razorpay Merchant Gateway Access Identifiers
NEXT_PUBLIC_RAZORPAY_KEY_ID="your_razorpay_live_or_test_key_id"
RAZORPAY_KEY_SECRET="your_razorpay_live_or_test_key_secret"

# Global System Routing URLs
NEXT_PUBLIC_URL="http://localhost:3000"

```

### 3. Running the Development Server

With the dependencies installed and the `.env.local` variables fully configured, start the Next.js compilation engine locally:

```bash
npm run dev

```

Open your web browser and navigate to `http://localhost:3000` to interact with your live application instance.

---
## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

