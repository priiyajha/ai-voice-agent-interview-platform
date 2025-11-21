# PrepWise Landing Page

## Overview

PrepWise is an AI-powered voice agent interview platform with a dark-mode landing page featuring a dual-path user experience. The landing page serves as a gateway for two distinct user types: Students (who want to practice interviews) and Recruiters (who want to streamline hiring). Built with Next.js, the application uses a simple, focused architecture centered on presenting these two primary call-to-action paths.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Choice: Next.js 16 with Pages Router**
- **Problem**: Need a performant, SEO-friendly landing page with server-side rendering capabilities
- **Solution**: Next.js Pages Router for straightforward routing and built-in SSR
- **Rationale**: The Pages Router provides a simpler mental model for this single-page application compared to the App Router, while still offering excellent performance and SEO benefits

**Styling: Tailwind CSS v4**
- **Problem**: Need rapid UI development with consistent dark-mode theming
- **Solution**: Tailwind CSS v4 with inline theme configuration
- **Rationale**: Tailwind enables quick prototyping with utility classes, and v4's inline theme system simplifies configuration. Dark-mode-only design is enforced through CSS custom properties

**Design Pattern: Single-Page Landing with Environment-Driven CTAs**
- **Problem**: Need to direct users to separate Student and Recruiter modules (potentially hosted elsewhere)
- **Solution**: Environment variables (`NEXT_PUBLIC_STUDENT_URL`, `NEXT_PUBLIC_RECRUITER_URL`) control button destinations
- **Alternatives Considered**: Hardcoded URLs, database-driven configuration
- **Pros**: Flexible deployment across environments, easy reconfiguration without code changes
- **Cons**: Requires proper environment variable setup in each deployment

### Component Structure

**Minimal Component Hierarchy**
- **Problem**: Simple landing page doesn't require complex component abstraction
- **Solution**: Single-file page component (`pages/index.js`) with inline JSX
- **Rationale**: Reduces unnecessary abstraction for a straightforward UI; easier to understand and modify

### User Experience Patterns

**Accessibility-First Approach**
- Semantic HTML with proper ARIA labels
- Keyboard navigation support through focus states
- High-contrast color scheme for readability
- Responsive design for all screen sizes

**Progressive Enhancement**
- Fallback behavior when environment variables aren't configured (links to `#/` with placeholder tooltip)
- Graceful handling of missing URLs to prevent broken user experience during setup

### Development Server Configuration

**Custom Port and Host Binding**
- **Problem**: Default Next.js dev server (localhost:3000) may not be suitable for all environments
- **Solution**: Custom configuration to bind to `0.0.0.0:5000`
- **Rationale**: Allows external access in containerized/cloud environments (like Replit), while port 5000 avoids common conflicts

## External Dependencies

### Core Framework
- **Next.js 16.0.3**: React framework providing SSR, routing, and build optimization
- **React 19.2.0**: UI library for component rendering
- **React-DOM 19.2.0**: React renderer for web

### Styling
- **Tailwind CSS v4**: Utility-first CSS framework
- **@tailwindcss/postcss v4**: PostCSS integration for Tailwind

### Development Tools
- **ESLint v9**: Code linting with Next.js configuration
- **eslint-config-next 16.0.3**: Next.js-specific ESLint rules

### Deployment
- **Vercel Platform**: Recommended deployment target (Next.js native hosting)
- No database required for current implementation
- No authentication system (public landing page)

### Environment Variables
- `NEXT_PUBLIC_STUDENT_URL`: Destination URL for Student Module CTA
- `NEXT_PUBLIC_RECRUITER_URL`: Destination URL for Recruiter Module CTA

**Note**: The `NEXT_PUBLIC_` prefix makes these variables accessible in the browser, which is necessary for client-side link rendering.

## Recent Changes (November 21, 2025)
- Initial project setup with Next.js 16 and Tailwind CSS v4
- Created hero landing page with HackerRank-inspired two-path layout
- Implemented blue → purple gradient theme with dark mode only
- Added environment variable integration with fallback handling
- Configured accessibility features (ARIA labels, semantic HTML, keyboard navigation)
- Added SEO meta tags
- Configured deployment settings for Replit autoscale
- Dev server configured to run on port 5000 with 0.0.0.0 binding
