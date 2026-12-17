# SaaS Landing Page

A modern, responsive SaaS landing page built with **Next.js 16, React 19, TypeScript, Tailwind CSS 4, and Framer Motion**.

This project demonstrates a product-focused SaaS landing page with a clean layout, reusable UI sections, animated visual elements, pricing plans, customer testimonials, and conversion-focused call-to-action sections.

The application is structured using the Next.js App Router, with each major landing page section maintained as an independent component. This makes the codebase easier to understand, maintain, and customize.

## Overview

The landing page is designed to introduce a fictional productivity SaaS product called **SaaS**, presenting its value proposition through a sequence of carefully structured sections.

Visitors are introduced to the product through a hero section, followed by brand logos, a product showcase, pricing options, testimonials, and a final call to action.

The visual experience combines Tailwind CSS utility classes with Framer Motion animations to create a more dynamic and engaging interface.

### Landing Page Sections

| Section | Component | Description |
|---|---|---|
| Header | `Header.jsx` | Sticky navigation with a promotional banner, brand logo, and navigation links. |
| Hero | `Hero.tsx` | Main headline, product introduction, CTA buttons, and animated decorative elements. |
| Logo Ticker | `LogoTicker.tsx` | Continuously scrolling brand logos to provide social proof. |
| Product Showcase | `ProductShowcase.tsx` | Product preview with decorative elements and scroll-based animations. |
| Pricing | `Pricing.tsx` | Three pricing tiers: Free, Pro, and Business. |
| Testimonials | `Testimonials.tsx` | Customer testimonials displayed in animated vertical columns. |
| Call to Action | `CallToAction.tsx` | Final conversion section encouraging visitors to sign up. |
| Footer | `Footer.jsx` | Brand identity, navigation links, and social media icons. |

## Tech Stack

The project uses the following technologies:

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | React framework, application routing, rendering, and build tooling. |
| [React 19](https://react.dev/) | Component-based UI development. |
| [TypeScript](https://www.typescriptlang.org/) | Static typing for TypeScript components. |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling and responsive layouts. |
| [Framer Motion](https://motion.dev/) | UI animations, scroll interactions, and motion effects. |
| [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Merging Tailwind CSS classes without conflicting utilities. |
| [ESLint 9](https://eslint.org/) | Code linting and static code checks. |
| [SVGR](https://react-svgr.com/) | Importing SVG files as React components through Webpack. |

### Development Tools

- Node.js
- npm
- TypeScript
- Next.js App Router
- Webpack configuration for SVG handling

## Project Structure

The repository keeps the application inside the `frontend/` directory.

```text
landingPageSaas-next/
└── frontend/
    ├── app/
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    │
    ├── components/
    │   └── sections/
    │       ├── CallToAction.tsx
    │       ├── Footer.jsx
    │       ├── Header.jsx
    │       ├── Hero.tsx
    │       ├── LogoTicker.tsx
    │       ├── Pricing.tsx
    │       ├── ProductShowcase.tsx
    │       └── Testimonials.tsx
    │
    ├── public/
    │   └── assets/
    │       ├── arrow-right.svg
    │       ├── avatar-1.png
    │       ├── avatar-2.png
    │       ├── avatar-3.png
    │       ├── ...
    │       ├── cog.png
    │       ├── cylinder.png
    │       ├── logo-acme.png
    │       ├── logo-apex.png
    │       ├── logosaas.png
    │       ├── noodle.png
    │       ├── product-image.png
    │       ├── pyramid.png
    │       ├── spring.png
    │       ├── star.png
    │       └── tube.png
    │
    ├── eslint.config.mjs
    ├── next.config.ts
    ├── package-lock.json
    ├── package.json
    ├── postcss.config.mjs
    ├── tsconfig.json
    └── README.md
```

### Directory Responsibilities

**`app/`**

Contains the Next.js App Router entry points and global application configuration.

- `page.tsx`: Main landing page that assembles all page sections.
- `layout.tsx`: Root layout, font configuration, HTML structure, and metadata.
- `globals.css`: Global styles and reusable Tailwind component classes.

**`components/sections/`**

Contains the individual landing page sections. Each component is responsible for its own UI and presentation.

Separating sections into individual components avoids placing the entire landing page implementation inside a single page file.

**`public/assets/`**

Contains the static visual resources used throughout the landing page, including product illustrations, decorative images, brand logos, avatars, and SVG icons.

## How the Application Works

### 1. Application Entry Point

The main application starts from:

```text
frontend/app/page.tsx
```

The `Home` component imports and renders the individual sections in sequence:

```tsx
export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <LogoTicker />
      <ProductShowcase />
      <Pricing />
      <Testimonials />
      <CallToAction />
      <Footer />
    </>
  );
}
```

This approach keeps the page composition straightforward. Each section can be modified independently without restructuring the entire page.

### 2. Root Layout and Fonts

The root layout is defined in:

```text
frontend/app/layout.tsx
```

It provides the HTML document structure and loads two fonts using Next.js Font Optimization:

- Geist
- Geist Mono

Global styles are also imported through this layout.

### 3. Styling System

The project uses Tailwind CSS 4 for styling.

Global and reusable component classes are defined in:

```text
frontend/app/globals.css
```

Some of the reusable classes include:

- `.btn`: Base button styling.
- `.btn-primary`: Primary button appearance.
- `.btn-text`: Secondary text button appearance.
- `.container-custom`: Responsive horizontal container.
- `.tag`: Small section labels.
- `.section-title`: Shared section heading typography.
- `.section-description`: Shared section description typography.
- `.section-heading`: Consistent heading container.
- `.card`: Reusable card appearance.

These classes establish a consistent design language across the different sections.

### 4. Animation and Motion

Framer Motion is used to create interactive visual effects.

The project includes several animation patterns:

| Component | Animation |
|---|---|
| Hero | Floating product illustrations and scroll-based vertical movement. |
| LogoTicker | Infinite horizontal logo scrolling. |
| ProductShowcase | Scroll-linked movement of decorative illustrations. |
| Pricing | Animated gradient text for the popular pricing badge. |
| Testimonials | Continuously scrolling testimonial columns. |
| CallToAction | Scroll-linked movement of decorative images. |

Some components use the `"use client"` directive because their animations rely on client-side React hooks and browser interactions.

For scroll-based animations, the implementation primarily uses:

- `useScroll()`
- `useTransform()`
- `motion.img`
- `useRef()`

This allows decorative elements to respond to the visitor's scroll position instead of remaining static.

### 5. SVG Handling

The project uses SVG files as React components.

The configuration is defined in:

```text
frontend/next.config.ts
```

SVGR is configured through Webpack so SVG assets can be imported and rendered directly as React components.

For example:

```tsx
import ArrowRight from "@/public/assets/arrow-right.svg";

export default function Example() {
  return <ArrowRight className="h-5 w-5" />;
}
```

This makes SVG icons easier to style using component props and Tailwind CSS classes.

### 6. Static Content and Data

Pricing plans and testimonials are currently defined inside their respective components.

For example:

- `Pricing.tsx` contains the Free, Pro, and Business plans.
- `Testimonials.tsx` contains the testimonial text, names, usernames, and avatar references.
- `LogoTicker.tsx` contains the brand logo references.

This means the current implementation does not require a database or external API to render the landing page.

## Features

- Responsive SaaS landing page layout.
- Component-based application structure.
- Next.js App Router architecture.
- Reusable Tailwind CSS styling.
- Animated hero illustrations.
- Scroll-based parallax-style visual effects.
- Infinite horizontal brand logo ticker.
- Product showcase section.
- Three-tier pricing presentation.
- Animated testimonial columns.
- Conversion-focused call-to-action section.
- Static image and SVG asset management.
- SVG-to-React component integration.
- TypeScript support.

## Getting Started

Follow the instructions below to run the project locally.

### Prerequisites

Make sure the following tools are installed:

- [Node.js](https://nodejs.org/) (a compatible Node.js version for Next.js 16).
- npm (included with Node.js).
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/DannyAmarta/landingPageSaas-next.git
```

### 2. Navigate to the Frontend Directory

The Next.js application is located inside the `frontend/` directory.

```bash
cd landingPageSaas-next/frontend
```

### 3. Install Dependencies

```bash
npm install
```

The repository includes `package-lock.json`, so npm can use the committed lockfile to install the project's dependency versions.

### 4. Start the Development Server

```bash
npm run dev
```

The development server uses Next.js with Webpack.

### 5. Open the Application

Visit:

```text
http://localhost:3000
```

The landing page should now be available in your browser.

## Available Scripts

The following scripts are defined in `frontend/package.json`.

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server using `next dev --webpack`. |
| `npm run build` | Creates an optimized production build. |
| `npm run start` | Starts the Next.js production server. |
| `npm run lint` | Runs ESLint to check the codebase. |

### Production Build

To create and run a production build:

```bash
npm run build
npm run start
```

The production server runs after the build has completed successfully.

## Customization Guide

The application is organized so that the most common visual modifications can be made directly within the relevant section.

| What to Customize | File |
|---|---|
| Navigation and header | `components/sections/Header.jsx` |
| Main heading and hero content | `components/sections/Hero.tsx` |
| Brand logos | `components/sections/LogoTicker.tsx` |
| Product illustration | `components/sections/ProductShowcase.tsx` |
| Pricing plans and features | `components/sections/Pricing.tsx` |
| Testimonials and customer profiles | `components/sections/Testimonials.tsx` |
| Final CTA content | `components/sections/CallToAction.tsx` |
| Footer and social media icons | `components/sections/Footer.jsx` |
| Global styles and design utilities | `app/globals.css` |
| Page section order | `app/page.tsx` |
| Font and metadata configuration | `app/layout.tsx` |
| SVG loader configuration | `next.config.ts` |

To replace images, update the corresponding files in:

```text
frontend/public/assets/
```

## Current Project Scope

This repository currently focuses on the frontend presentation layer.

The following capabilities are not implemented in the inspected codebase:

- Backend services.
- Database integration.
- User authentication and authorization.
- Real subscription management.
- Payment gateway integration.
- Dynamic pricing retrieved from an API.
- Persistent customer data.
- Functional user registration or sign-in flows.
- CMS integration.

The pricing plans, testimonials, navigation labels, and CTA content are presentation data. The displayed buttons are UI elements and are not connected to a complete signup, checkout, or subscription workflow.

In other words, this repository provides the visual foundation for a SaaS marketing website rather than a complete SaaS application.

## Development Notes

- The project uses a mixture of `.tsx` and `.jsx` component files.
- Components that use Framer Motion hooks or browser-dependent animation behavior are marked with `"use client"`.
- Images are primarily served from the local `public/assets/` directory.
- The project uses the `@/` import alias to reference files within the frontend directory.
- Tailwind CSS classes provide the responsive layout and design system.
- `tailwind-merge` is used in the pricing component to combine conditional utility classes.

When adding a new landing page section, create a component under `components/sections/` and import it into `app/page.tsx`.

## Future Improvements

Possible directions for extending the project include:

- Add functional navigation and section anchors.
- Connect CTA buttons to actual registration or contact flows.
- Introduce a backend API for dynamic product content.
- Integrate authentication if the project evolves into a SaaS application.
- Connect pricing plans to a real subscription and payment system.
- Manage testimonials and customer logos through a CMS.
- Improve accessibility and interactive navigation on mobile devices.
- Add automated testing and continuous integration.

These are potential extensions, not existing features.

## License

No explicit open-source license is currently documented in this repository.

Please check with the repository owner before redistributing or using the project in ways that require an open-source license.

---

**Built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.**

Repository: [DannyAmarta/landingPageSaas-next](https://github.com/DannyAmarta/landingPageSaas-next)
