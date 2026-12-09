# Project memory

## Product intent & audience

- Single-page developer portfolio for Darshan H Naik, 3rd-semester B.Tech CSE student, showcasing skills, projects, learning journey, and contact info.
- Audience: recruiters, peers, and potential collaborators/employers.
- Sections: Home (hero), About, Skills, Projects, Learning Journey, Contact; all nav links are anchor-based smooth-scroll.

## Brand personality & voice

- Passionate, growth-oriented student developer: programming, web development, problem-solving, real-world applications.
- Professional yet approachable tone; developer-identity visuals (code-card motif in hero).

## Visual design & UX direction

- Strict white/sky-blue palette: white background (#FFFFFF), ice-blue secondary (#EAF8FF), sky-blue accent (#87CEEB), dark navy text (#123047), sky-blue buttons with white text.
- Sky-blue gradient accents in headings/buttons; soft background decorations (floating sky-blue shapes); ice-blue tints alternate sections.
- Minimal, clean, professional; avoid dark backgrounds, neon, excessive colors.
- Cards: white with subtle sky-blue borders/shadows; tech tags on project cards.
- Scroll-reveal animations, hover effects, smooth scrolling; animated skill progress bars grouped by category.
- Responsive across mobile/tablet/desktop with mobile hamburger menu; hero has floating code-card visual plus GitHub/LinkedIn buttons.

## Decisions, constraints & rationale

- Built with Vite + React, reusable section components, lucide-react icons, Tailwind classes, `@/` path alias — no extra UI packages.
- Project cards (Sports Club Management, IPL Ticket Booking, CollegeFinder, Line Editor) show an "In Progress" badge instead of repo links — actual GitHub URLs intentionally not invented; waiting on user to supply them.
- Contact form is backed by a real backend: submissions stored in a Supabase-style database table and received via a small server function; has sending/success/error states and was tested end-to-end.
- Fonts and page title updated during setup.

## Open questions & assumptions

- Actual GitHub repo links for the four projects are pending from the user; wire them into project cards when provided.
- Learning Journey timeline content (B.Tech → current full-stack focus → next steps) was composed; confirm accuracy with the user.