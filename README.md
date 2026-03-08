# 🔍 SEO Engine & Advisor

An AI-powered SEO audit tool built with React and Claude AI.

## Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher
- An [Anthropic API key](https://console.anthropic.com)

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the app
npm start
```

The app will open at **http://localhost:3000**

On first launch, you'll be prompted to enter your Anthropic API key.  
Your key is stored in your browser's localStorage — never sent anywhere except directly to Anthropic.

## Features

- **Overview** — Overall SEO score gauge + per-category breakdown
- **Keywords** — Primary keywords, missing opportunities, density analysis
- **Content** — Word count, readability, headings, link analysis, suggestions
- **Technical** — Pass/fail checklist for meta tags, HTTPS, sitemap, schema, etc.
- **Backlinks** — Domain authority estimate, anchor texts, link-building tips
- **Action Plan** — Prioritized tasks ranked by impact and effort
- **AI Chat** — Ask follow-up questions about the site's SEO after any audit

## Build for Production

```bash
npm run build
```

This creates an optimized static build in the `build/` folder you can deploy anywhere.
