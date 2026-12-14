# SwiftExpress

**Moving the World Forward.**

A responsive logistics and courier website built with Vue 3, TypeScript and Vite.

## Getting started

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Current frontend scope

- Responsive company homepage and mobile navigation
- Domestic, international and business service sections
- Shipment tracking input interface
- Shipping estimate request interface
- Business enquiry contact
- FAQ and support contact links

## Integration status

This repository currently contains the frontend. Live shipment tracking, rate calculation, customer accounts, payment processing, pickup scheduling, notifications, carrier integrations and the operations/admin portal require secure backend services and real logistics-provider data. The tracking and quote interfaces intentionally do not display fabricated shipment results or prices.

## Deployment

Import this GitHub repository into Vercel. Select the Vite framework preset, use `npm run build` as the build command and `dist` as the output directory.
