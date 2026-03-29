# Candidate Pipeline Dashboard

A responsive frontend for a recruitment SaaS module built with Next.js, React, TypeScript, and Tailwind CSS.

## Getting Started

First, install dependencies:
```bash
npm install
```

Then, run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Approach & Assumptions
- **Architecture**: A modular component structure splitting the app into `layout`, `job`, `pipeline`, `candidate`, and `filters` components. This allows each section to maintain its own logic while sharing common mock data via the top-level page state.
- **State Management**: The application state (filters, selected candidate, Kanban/Table view toggle) is managed centrally in `page.tsx` using `useState` and `useMemo` for rapid, derived filtering state. 
- **Styling**: I opted to use pure Tailwind CSS with standard classes rather than a third-party heavily-styled component library, aside from combining `clsx` and `tailwind-merge`. This ensures maximum flexibility for creating the specific desired purple-gradient and glassmorphism B2B SaaS aesthetics.
- **Pipeline Mode**: Since the prompt asked for Kanban or Table layout, I implemented *both*, allowing the user to toggle between them. The Kanban view handles vertical scrolling dynamically within its own columns.

## If I Had More Time
1. **Drag and Drop**: I would fully integrate `@hello-pangea/dnd` for fluid drag-and-drop mechanics in the Kanban board to actually update the candidate stages locally.
2. **Server-Side Rendering / API Intercepts**: Move data fetching to actual Next.js Server Components, integrating with a proper database like Prisma or Supabase, while keeping interactivity in Client Components.
3. **Complex State Management**: If the filters grow more complex, I would move from local React state to a globally accessible store (like `zustand`) or URL Search Params (`next/navigation` hooks) so filters could be shareable via URL.
4. **Accessibility**: Radix UI primitives should be leveraged more heavily for the Drawer and Select elements to provide maximum accessibility (ARIA tags, focus trapping, keyboard navigation).
