# PrepWise Landing Page

## Overview
A dark-mode Next.js landing page for PrepWise - AI Voice Agent Interview Platform. Features a HackerRank-inspired two-path layout with Student and Recruiter module buttons.

## Tech Stack
- Next.js 16 (Pages Router)
- React 19
- Tailwind CSS v4
- Node.js 20

## Project Structure
- `/pages/index.js` - Main hero landing page
- `/pages/_app.js` - App wrapper with global styles
- `/styles/globals.css` - Global styles and Tailwind configuration
- `/.env.local.example` - Environment variable template

## Environment Variables
Add these to `.env.local` or Replit Secrets:
- `NEXT_PUBLIC_STUDENT_URL` - URL for Student Module
- `NEXT_PUBLIC_RECRUITER_URL` - URL for Recruiter Module

## Features
- Dark mode only design with blue → purple gradient
- Two large CTA buttons with hover effects (scale + shadow)
- Environment variable integration with fallback handling
- Placeholder tooltip when URLs not configured
- Fully accessible (semantic HTML, ARIA labels, keyboard navigation)
- SEO optimized with meta tags
- Responsive design

## Development
```bash
npm run dev    # Start dev server on port 5000
npm run build  # Build for production
npm run start  # Start production server
```

## Recent Changes
- Initial project setup (Nov 21, 2025)
- Created hero landing page with two-path layout
- Configured Tailwind CSS v4 with dark theme
- Added environment variable handling
- Configured dev server to bind to 0.0.0.0:5000
