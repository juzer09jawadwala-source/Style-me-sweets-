# 🍫 Style Me Sweets / Brownie Atelier

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.3-FF0055?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)
[![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-black?style=for-the-badge)](https://lenis.darkroom.engineering/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

A luxury, scroll-driven digital storefront and ordering experience engineered for **Style Me Sweets (Brownie Atelier)**. Built for small-batch gourmet brownie and confectionery artisans, featuring a 60 FPS HTML5 canvas frame scrubber, real-time persistent box builder, and zero-fee direct WhatsApp order dispatch.

---

## ✨ Key Features

- **🎞️ 60 FPS Scroll-Linked Canvas Hero**: Decodes image sequences in advance and scrubs smoothly across frames inside `requestAnimationFrame` using HTML5 `<canvas>`, outperforming heavy video elements with zero playback lag.
- **📦 Custom Box & Flavour Customizer**: Interactive selection across artisanal brownie flavours, box configurations (Sampler, Box of 6, Party 12), and add-ons.
- **🛒 Persistent Shopping Cart (`lib/cart.tsx`)**: Mirrored to `localStorage`, ensuring customer box selections survive page reloads and browser closures.
- **💬 Direct WhatsApp Order Dispatch (`lib/whatsapp.ts`)**: Generates clean, itemized WhatsApp order messages routed directly to the bakery with customer name, delivery address, and time slot fields pre-formatted.
- **🌊 Inertial Smooth Scrolling**: Powered by **Lenis** for tactile, organic momentum scrolling.
- **📍 Keyless Google Maps Embed**: Embedded responsive bakery location pin using keyless maps endpoints.
- **⚡ Zero Platform Fees**: Eliminates third-party delivery marketplace commissions and monthly subscription costs.

---

## 🛠️ Tech Stack & Architecture

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Framework** | Next.js 14 (App Router) | High-speed server-rendered and statically generated storefront |
| **Language** | TypeScript 5 | Strict types across product catalogs, box sizes, and cart context |
| **Styling** | Tailwind CSS | Editorial luxury bakery color palette and responsive layout |
| **Animations** | Framer Motion & Canvas | Scroll-linked hero scrubbing and UI entrance motions |
| **Smooth Scroll** | Lenis | Hardware-accelerated browser scroll smoothing |
| **Hosting** | Vercel | Global edge CDN with automated Git deployments |

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/juzer09jawadwala-source/Style-me-sweets-.git
cd Style-me-sweets-
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser. *(Placeholder hero frames are automatically synthesized on first run so the scrub sequence works immediately).*

### 4. Production Build
```bash
npm run build
npm run start
```

---

## ⚙️ Customization Guide

All brand configuration lives in **`lib/site.ts`**:

| Parameter | Location | Description |
| :--- | :--- | :--- |
| **Brand & Tagline** | `site.brand`, `site.tagline` | Display names across navigation and footer |
| **WhatsApp Line** | `site.phoneE164` | Target WhatsApp recipient phone number |
| **Maps Pin** | `site.mapQuery` | Physical bakery address or Google Plus Code |
| **Delivery Threshold** | `site.freeDeliveryAbove` | Threshold for free delivery progress trigger |

Product descriptions, swatches, and pricing are defined cleanly in **`lib/products.ts`**.

---

## 📁 Project Structure

```text
├── app/                     # Next.js App Router pages and layout
├── components/              # ScrollSequence, ProductCard, CartDrawer, Maps
├── lib/
│   ├── cart.tsx             # React Cart Context & localStorage sync
│   ├── products.ts          # Gourmet flavour definitions and pricing
│   ├── site.ts              # Business details and brand configuration
│   └── whatsapp.ts          # WhatsApp receipt formatting engine
├── public/                  # Product imagery and hero sequence frames
├── scripts/                 # Automated frame generation scripts
├── tailwind.config.ts       # Design tokens and custom typography
└── tsconfig.json            # TypeScript configuration
```

---

## 🌐 Deploy to Vercel

1. Push your repository to **GitHub**.
2. Import the repository in [Vercel](https://vercel.com).
3. No environment variables required — accept the defaults and click **Deploy**.

---

## 📄 License

© 2026 **Style Me Sweets / Brownie Atelier**. Handcrafted with pride.

---

## Component Demonstrations

Key UI components and modules included in this repository:

- `components/CartDrawer.tsx`
- `components/FloatingActions.tsx`
- `components/Footer.tsx`
- `components/HeroSequence.tsx`
- `components/MapEmbed.tsx`
- `components/Marquee.tsx`
- `components/Navbar.tsx`
- `components/ProductCard.tsx`

**Usage Example:**
```tsx
// Import and mount any component from its module path, e.g.:
import Component from "./components/CartDrawer";

export function Demo() {
  return <Component />;
}
```
> Run the local dev server (`Installation` above) to explore all interactive component states in the browser.

## Development Roadmap

Planned features and open-source milestones are tracked in [ROADMAP.md](./ROADMAP.md).

## Contributing

Contributions, issues, and feature requests are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.
