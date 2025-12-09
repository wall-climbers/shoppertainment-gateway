# Shoppertainment Gateway

> China Content Globalization Platform - Enabling content creators to generate engaging shoppertainment content for different markets

## Overview

Shoppertainment Gateway is a SaaS platform that enables Chinese content creators to publish content to Meta platforms (Facebook & Instagram) and reach global audiences in Thailand, Vietnam, Philippines, and the United States.

### Key Features

- **Global Content Publishing**: Proxy service over China's firewall for Meta platforms
- **AI-Powered Localization**: Generate subtitles, lip-sync audio, and AI avatars for different markets
- **MCN Integration**: Bridge between content creators and Multi-Channel Networks
- **Analytics Dashboard**: Track content performance across different demographics

## Project Team

- Eric Bryan Heng Guang Lim
- David Eom

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## User Roles

### Content Creator
Content creators can:
- Upload and publish content to Meta platforms
- Use AI localization services (subtitles, lip-sync, avatars)
- View analytics and engagement metrics
- Manage their content library

### MCN Network Admin
MCN admins can:
- Manage multiple content creators
- View network-wide analytics
- Oversee content library across creators
- Facilitate creator services

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: Lucide React

## Project Structure

```
shoppertainment-gateway/
├── src/
│   ├── components/
│   │   └── auth/
│   │       ├── LoginForm.tsx
│   │       └── SignupForm.tsx
│   ├── pages/
│   │   ├── AuthPage.tsx
│   │   ├── CreatorDashboard.tsx
│   │   └── MCNDashboard.tsx
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Future Features

- Meta account creation and management
- One-click ad creation and post boosting
- Advanced AI localization services:
  - Multi-language subtitle generation
  - Lip-sync audio generation
  - AI avatar creation with HeyGen/Sora
  - Script transformation with localized slang
- Content analytics and performance tracking
- MCN service marketplace

## License

Private - All rights reserved

