# M M Enterprise — Housekeeping & Cleaning Services Website

A modern, responsive multi-page marketing and enquiry website built for **M M Enterprise**, a residential and commercial housekeeping business based in Nana Chiloda, Ahmedabad, Gujarat.

## Pages & Features

- **Home (`#home`)**: Hero showcase, Justdial trust highlights (`4.8/5` across `51` ratings, established `2017`, eco-friendly housekeeping), services preview grid, and quote call-to-action banner.
- **Services (`#services`)**: Full directory of core offerings—Hotel Housekeeping Services, College Campus Cleaning Services, Monthly Housekeeping Services (`₹16,000 / session`), and Monthly Cleaning Services (`₹18,000 / session`)—with direct `Enquire now` pre-selection.
- **About Us (`#about`)**: Company overview, key metrics bar, and target sectors (Homes, Offices & Hotels, College Campuses).
- **Contact Us (`#contact`)**: Direct click-to-call (`07947355096`), Google Maps directions to the Nana Chiloda address, operating hours (`Open until 11:00 PM`), and an interactive quote request form with pre-selected service support.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Local Development

```bash
npm install
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

The production bundle is output to `dist/`.

## Project Structure

```text
├── public/
│   └── images/          # Editorial service and hero photography
├── src/
│   ├── components/      # Shared Header, Footer, and CtaBanner
│   ├── data/            # Business details and service catalog
│   ├── pages/           # HomePage, ServicesPage, AboutPage, ContactPage
│   ├── App.tsx          # Hash-based page routing and state
│   ├── index.css        # Tailwind v4 entry and typography defaults
│   └── main.tsx         # Application mount
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Deploying

This is a static Vite application (`dist/`) and can be deployed directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**.
