# Copilot Instructions for KingGen Ministries

## Project Overview

This is a Next.js 14 website for KingGen Ministries, a faith-based organization providing counseling, teaching, and ministry resources. The site is built with:

- **Framework**: Next.js 14.2.5 (App Router)
- **Language**: TypeScript 5.5.4
- **Styling**: Tailwind CSS 3.4.10
- **Fonts**: Adobe Fonts (Cera Pro for headings, Archivo for body)

## Project Structure

```
app/
├── about/          # About page
├── appointments/   # Calendly integration for booking
├── contact/        # Contact form with Formspree
├── donate/         # Donation page with Donorbox
├── podcast/        # Podcast episodes with Spotify embeds
├── vlog/           # Video content page
├── layout.tsx      # Root layout with header/footer
├── page.tsx        # Homepage
├── robots.ts       # Dynamic robots.txt
└── globals.css     # Global styles and CSS variables
```

## Development Workflow

### Installation

```bash
npm install --legacy-peer-deps
```

Note: Use `--legacy-peer-deps` due to ESLint 9 compatibility issues with eslint-config-next.

### Available Scripts

- `npm run dev` - Start development server on port 3000
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint (currently has ESLint 9 compatibility issues)

### Building and Testing

Before making changes:
1. Run `npm run build` to verify the build works
2. The build process includes:
   - TypeScript type checking
   - Static page generation
   - Route compilation

The linter currently has compatibility issues with ESLint 9, so focus on TypeScript errors and build success.

## Code Style Guidelines

### TypeScript/React

- Use TypeScript for all new files
- Prefer functional components with hooks
- Use `"use client"` directive only when necessary (client-side interactions, hooks like `useEffect`)
- Keep server components as the default

### Styling

- Use Tailwind CSS utility classes
- Follow existing patterns for button styles: `.btn`, `.btn-primary`, `.btn-outline`
- Use `.container` class for consistent page width and padding
- Brand colors are defined in `tailwind.config.ts`:
  - Primary: `#1d4ed8` (blue)
  - Accent: `#9333ea` (purple)

### Component Patterns

```tsx
// Server component (default)
export default function PageName() {
  return (
    <section className="container py-12">
      <h1 className="font-heading text-3xl">Title</h1>
      <p className="mt-3 text-gray-700">Description</p>
    </section>
  );
}

// Client component (when needed)
"use client";
import { useEffect } from "react";

export default function ClientPage() {
  useEffect(() => {
    // Client-side logic
  }, []);
  
  return (/* JSX */);
}
```

## Key Integration Points

### Third-Party Services (Placeholders)

The following integrations have placeholder values that need to be configured:

1. **Formspree** (`app/contact/page.tsx`): Replace `REPLACE_WITH_YOUR_FORM_ID`
2. **Calendly** (`app/appointments/page.tsx`): Replace `YOUR-CALENDLY-USERNAME`
3. **Donorbox** (`app/donate/page.tsx`): Replace `replace_with_your_campaign_id`
4. **Adobe Fonts** (`app/layout.tsx`): Currently using kit `yqt0fpz`

When working on these files, preserve the placeholder comments and structure.

## SEO and Metadata

- Metadata is configured in `app/layout.tsx`
- Dynamic robots.txt is generated via `app/robots.ts`
- Set `NEXT_PUBLIC_NO_INDEX=true` to prevent indexing (for staging environments)

## Common Tasks

### Adding a New Page

1. Create a new directory in `app/`
2. Add `page.tsx` with the page component
3. Update navigation in `app/layout.tsx` (Header component) if needed
4. Keep consistent structure:
   ```tsx
   export default function NewPage() {
     return (
       <section className="container py-12">
         <h1 className="font-heading text-3xl">Page Title</h1>
         <p className="mt-3 text-gray-700">Description</p>
       </section>
     );
   }
   ```

### Modifying Styles

1. Check `app/globals.css` for custom CSS variables and utilities
2. Use Tailwind classes when possible
3. Update `tailwind.config.ts` for theme extensions
4. Font families are mapped via CSS variables in `globals.css`

### Updating Third-Party Integrations

1. External scripts are loaded via `useEffect` in client components
2. Use `noscript` fallbacks for accessibility
3. Preserve setup comments for future reference

## Important Considerations

- **Middleware**: There's a `middleware.ts` file that may handle routing or auth
- **Environment Variables**: Check for `NEXT_PUBLIC_NO_INDEX` for robots.txt behavior
- **Node Version**: Requires Node.js >= 18.18.0 (specified in package.json)
- **Static Generation**: All pages are statically generated at build time
- **Client Components**: Only used for pages with interactive features (appointments, donate, contact form submission)

## Testing Changes

1. Run `npm run build` to verify static generation works
2. Check TypeScript compilation errors
3. Verify all routes compile successfully
4. Test locally with `npm run dev` before committing

## When Making Changes

- Preserve existing component structure and patterns
- Maintain consistent spacing and layout (container, py-12, etc.)
- Keep font classes consistent (font-heading for titles, default for body)
- Don't modify working placeholder configurations unless specifically requested
- Preserve helpful comments about integration setup
- Ensure changes work with static site generation (no runtime-only features)
