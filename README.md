This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

Project Summary: Nazmul Hasan Portfolio

This is a personal portfolio website for Nazmul Hasan, a Full Stack Web Developer. It is built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, next-themes, Lucide React, React Icons, and next/image.

Important instruction:
This project uses Next.js 16. Before changing Next.js-specific APIs or conventions, read the relevant docs inside `node_modules/next/dist/docs/` because this version may differ from older Next.js behavior.

Main purpose:
The site presents Nazmul Hasan’s skills, services, experience, projects, contact details, and resume. It is a single-page portfolio with animated sections, dark/light theme support, project filtering, project detail modals, a contact form UI, and polished scroll/mouse effects.

Main route:
`src/app/page.tsx` renders the homepage sections in this order:

1. Navbar
2. Hero
3. Services
4. About
5. Experience
6. Projects
7. Contact
8. Footer

App shell:
`src/app/layout.tsx` loads DM Serif Display, DM Sans, and DM Mono using `next/font/google`. It sets SEO metadata for “Nazmul Hasan - Fullstack Web Developer”, wraps the app in `ThemeProvider`, and globally renders `ScrollProgress` and `CursorGlow`.

Styling:
Global styles live in `src/app/globals.css`. The design uses a light/dark palette:

- Light background: `#F9F7F7`
- Light primary: `#3F72AF`
- Dark background: `#080D14`
- Dark primary: `#3F8EFC`

The site uses Tailwind utility classes, custom CSS tokens, glass effects, skeleton shimmer, gradient text, scrollbars, smooth scrolling, and reduced-motion support.

Key components:

- `Navbar.tsx`: fixed responsive navbar with scroll-spy, mobile drawer, theme toggle, and “Hire Me” button.
- `Hero.tsx`: animated intro section with name, rotating role text, profile image, stats, social links, resume download, and CTA buttons.
- `Services.tsx`: compact service grid with hover tooltips for full stack, frontend, backend, REST API, database, and performance services.
- `About.tsx`: bio, latest roles, tools list, and animated skill proficiency bars.
- `Experience.tsx`: timeline for work and education, plus highlight cards and contact CTA.
- `Projects.tsx`: filterable project grid with “All”, “Full Stack”, and “Frontend” categories. Each project has image, tags, description, live link, client repo, optional server repo, and a modal with features.
- `Contact.tsx`: contact info, availability card, and client-side validated contact form. The form currently simulates submission with a timeout; it does not send real emails.
- `Footer.tsx`: brand summary, navigation links, social/contact links, availability badge, and back-to-top button.
- `ScrollProgress.tsx`: top scroll progress bar and floating scroll-to-top button.
- `CursorGlow.tsx`: desktop-only glowing cursor-follow effect.
- `Skeletons.tsx`: reusable skeleton UI components.
- `ThemeProvider.tsx`: wrapper around `next-themes`.

Projects shown:

1. Translingua Institute - full stack language learning site using React, Node.js, Stripe, JWT, MongoDB.
2. Taste Haven - Bangladeshi restaurant site using React, Firebase, Node.js, MongoDB.
3. Tiny Driver Toy - toy store app using React, Firebase, Node.js, MongoDB.
4. Developers Job - frontend job hunting demo using React, Local Storage, Firebase.
5. MediBridge - healthcare platform using Next.js, Redux, TanStack Query, Node.js, Express, PostgreSQL, Prisma, JWT, Zod, Cloudinary, Redis, RabbitMQ.

Public assets:

- `/public/personal-img.png`
- `/public/logoNH.png`
- `/public/favicon.png`
- `/public/resume.pdf`
- `/public/projects/medibridge-patient.png`
- `/public/projects/medibridge-admin.png`

Config:
`next.config.ts` allows remote images from `https://i.ibb.co`.

Utilities:
`src/lib/utils.ts` exports `cn()` using `clsx` and `tailwind-merge`.

Notes for future AI work:

- Many components are client components because they use Framer Motion, browser events, state, or effects.
- The contact form is UI-only and should be connected to an API/email service if real messaging is needed.
- The hero copy currently says “UI/UX and brand design,” while the rest of the site positions Nazmul as a full stack developer. This copy may need alignment.
- Metadata still contains placeholder values like `https://your-domain.com` and `@yourhandle`.
- The README is still the default Next.js README and does not describe this actual portfolio yet.
