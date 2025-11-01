# AGENTS.md - Wedding Website Project

## Commands
- Dev server: `npm run dev`
- Build: `npm run build`
- Start production: `npm start`
- Test: `npm test`
- Lint: `npm run lint`
- Type check: `tsc --noEmit`

## Architecture
- Next.js 14+ with App Router (`app/` directory)
- Pages: home, schedule, RSVP, photo gallery, registry
- Use Server Components by default, Client Components only when needed ('use client')
- API routes in `app/api/` for backend logic (RSVP submissions, etc.)
- Public assets in `public/` folder

## Code Style
- TypeScript for all files
- Use functional components with React Hooks
- Naming: camelCase for variables/functions, PascalCase for components
- Import order: React, Next.js, third-party, local components, utilities, types
- Use Tailwind CSS or CSS Modules for styling
- Async/await for data fetching, handle errors with try-catch
- **Mobile-first responsive design**: use `sm:`, `md:`, `lg:` breakpoints, test on mobile devices
- Optimize images with Next.js Image component for performance
