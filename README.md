# PrivyPDF - Privacy-First PDF Toolkit

> 32 PDF tools that run 100% in your browser. No uploads, no accounts, no tracking - your files never leave your device.

## Overview

PrivyPDF is a privacy-first PDF toolbox built as an offline-capable PWA. Every tool runs client-side in the browser, so documents are never uploaded to a server. The UI ships in 7 languages and the app keeps working offline once installed.

## Highlights

- 100% client-side processing - nothing is uploaded anywhere
- Offline-capable PWA (installable on desktop and mobile)
- Localized UI in 7 languages
- SEO-optimized tool pages, plus blog, privacy-policy and terms pages

## Tools (examples)

- Compress PDF to 100 KB / 200 KB
- Merge PDF files (dedicated desktop and phone flows)
- Extract text from any PDF
- Redact a PDF properly
- Remove password from a PDF you own
- Sign a PDF on your phone
- Add text and images to a PDF
- Convert images to WebP
- ID photo maker with print presets

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run build
npm start
```

## Tech Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 + shadcn/ui
- pdf-lib (`@cantoo/pdf-lib`) for all PDF processing
- Prisma (optional backend)

## Author

**Shoaib Arshad** - [GitHub](https://github.com/shoaibarshad80) - [Portfolio](https://shoaibarshad-seven.vercel.app)
