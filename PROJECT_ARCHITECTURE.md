# Python Training Ranchi — Project Architecture

**Status:** Baseline architecture  
**Project type:** Python training institute website with a lightweight admin dashboard  
**Repository model:** Single Git repository with separate frontend and backend applications

## 1. Project goals

Build a responsive website for a Python training institute in Ranchi. The initial release includes:

- Public home page
- Courses listing and course detail pages
- Blog listing and article pages
- Contact page and contact form
- Enquiry form and enquiry management
- Admin login and dashboard
- Admin management for courses, blogs, enquiries, contact submissions and basic site settings

Keep the first release simple. Do not add student portals, attendance, batches, payments, certificates or placement-management workflows unless explicitly approved later.

## 2. Architecture overview

```text
python-training-ranchi/
├── frontend/       # Next.js website and admin UI
├── backend/        # NestJS REST API
├── database/       # Prisma schema, migrations and seed
├── docs/           # Architecture and API documentation
├── AGENTS.md       # Shared instructions for coding agents
├── GEMINI.md       # Gemini-oriented project context
├── .env.example
├── .gitignore
└── README.md
```

The frontend and backend are separate applications but live in one Git repository. The frontend must communicate with the backend through documented HTTP APIs. It must never connect directly to PostgreSQL.

## 3. Technology stack

| Area | Technology |
|---|---|
| Frontend | Next.js App Router, React, TypeScript |
| Styling | Tailwind CSS |
| UI primitives | Accessible reusable components; shadcn/ui where useful |
| Icons | Lucide |
| Animation | Framer Motion; GSAP only when a specific effect requires it |
| Backend | NestJS, TypeScript |
| API | REST, version prefix `/api/v1` |
| Database | PostgreSQL |
| ORM and migrations | Prisma |
| Validation | class-validator/class-transformer in NestJS |
| API documentation | Swagger / OpenAPI |
| Testing | Jest and Playwright |
| Version control | Git |

Use compatible stable package versions at implementation time. Do not upgrade major dependencies without approval.

## 4. Folder structure

```text
python-training-ranchi/
│
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   ├── src/
│   │   ├── app/
│   │   │   ├── (website)/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── about/page.tsx
│   │   │   │   ├── courses/page.tsx
│   │   │   │   ├── courses/[slug]/page.tsx
│   │   │   │   ├── blog/page.tsx
│   │   │   │   ├── blog/[slug]/page.tsx
│   │   │   │   └── contact/page.tsx
│   │   │   └── admin/
│   │   │       ├── login/page.tsx
│   │   │       └── (protected)/
│   │   │           ├── dashboard/page.tsx
│   │   │           ├── courses/page.tsx
│   │   │           ├── blogs/page.tsx
│   │   │           ├── enquiries/page.tsx
│   │   │           ├── contacts/page.tsx
│   │   │           └── settings/page.tsx
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── layout/
│   │   │   ├── website/
│   │   │   └── admin/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── courses/
│   │   │   ├── blogs/
│   │   │   ├── enquiries/
│   │   │   └── contact/
│   │   ├── lib/
│   │   ├── services/          # Typed API client and endpoint functions
│   │   ├── hooks/
│   │   ├── types/
│   │   └── styles/
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── common/            # Guards, filters, decorators, pipes
│   │   ├── config/
│   │   ├── database/          # Prisma service/module
│   │   ├── auth/
│   │   ├── admin-users/
│   │   ├── courses/
│   │   ├── course-categories/
│   │   ├── blogs/
│   │   ├── blog-categories/
│   │   ├── enquiries/
│   │   ├── contact-submissions/
│   │   ├── media/
│   │   ├── dashboard/
│   │   └── settings/
│   ├── test/
│   ├── .env.example
│   └── package.json
│
├── database/
│   └── prisma/
│       ├── schema.prisma
│       ├── migrations/
│       └── seed.ts
│
├── docs/
│   ├── PROJECT_ARCHITECTURE.md
│   ├── API_DOCUMENTATION.md
│   ├── DATABASE_SCHEMA.md
│   ├── UI_DESIGN_SYSTEM.md
│   └── DEPLOYMENT.md
│
├── AGENTS.md
├── GEMINI.md
├── .env.example
├── .gitignore
└── README.md
```

Keep components and modules focused. Do not create empty folders or speculative modules before they are needed.

## 5. Public website routes

| Route | Purpose |
|---|---|
| `/` | Home page |
| `/about` | Institute information |
| `/courses` | Course catalogue |
| `/courses/[slug]` | Course details |
| `/blog` | Blog listing |
| `/blog/[slug]` | Blog article |
| `/contact` | Contact information and form |

The home page should introduce the institute, highlight courses, explain the learning approach, show approved projects/testimonials, and provide clear enquiry/contact calls to action.

## 6. Admin dashboard routes

| Route | Purpose |
|---|---|
| `/admin/login` | Admin authentication |
| `/admin/dashboard` | Overview and recent activity |
| `/admin/courses` | Create, edit, publish and archive courses |
| `/admin/blogs` | Create, edit, publish and unpublish articles |
| `/admin/enquiries` | View and update enquiry status |
| `/admin/contacts` | Review contact form submissions |
| `/admin/settings` | Basic institute and website settings |

Protect all dashboard routes. Enforce authorization in the backend as well as the frontend; hiding a menu item is not security.

## 7. Backend modules and API outline

All API routes use `/api/v1`.

| Module | Example endpoints |
|---|---|
| Auth | `POST /auth/login`, `POST /auth/logout`, `GET /auth/me` |
| Courses | `GET /courses`, `GET /courses/:slug` |
| Admin courses | `POST /admin/courses`, `PATCH /admin/courses/:id`, `DELETE /admin/courses/:id` |
| Blogs | `GET /blogs`, `GET /blogs/:slug` |
| Admin blogs | `POST /admin/blogs`, `PATCH /admin/blogs/:id`, `DELETE /admin/blogs/:id` |
| Enquiries | `POST /enquiries` |
| Admin enquiries | `GET /admin/enquiries`, `PATCH /admin/enquiries/:id` |
| Contact | `POST /contact` |
| Admin contacts | `GET /admin/contacts`, `PATCH /admin/contacts/:id` |
| Dashboard | `GET /admin/dashboard/summary` |
| Settings | Public-safe settings read endpoint and protected admin update endpoint |
| Health | `GET /health` |

Use DTOs and validation for all incoming data. Add pagination, filtering and sorting to admin list endpoints. Return consistent response and error formats. Document endpoints in Swagger.

## 8. Initial database entities

Start with only the entities needed by the agreed scope:

- `AdminUser` — admin identity, password hash and active status
- `CourseCategory` — course grouping
- `Course` — title, slug, summary, description, syllabus, published status and SEO fields
- `BlogCategory` — blog grouping
- `BlogPost` — title, slug, excerpt, content, cover image, author, status, publish date and SEO fields
- `Enquiry` — name, phone, email, interested course, message, status and timestamps
- `ContactSubmission` — name, contact details, subject, message and timestamps
- `Media` — file metadata and storage key/URL
- `SiteSetting` — institute contact details and basic site configuration

Use Prisma relations, indexes and unique constraints where appropriate. Store timestamps in a consistent UTC format. Keep migration history in `database/prisma/migrations`. Never edit an already-applied migration; create a new migration for schema changes.

Do not store plain-text passwords. Do not store uploaded file binaries in PostgreSQL; store files in configured storage and keep metadata in the database.

## 9. Frontend/backend responsibilities

### Frontend

- Render public pages and admin interface.
- Provide responsive layouts, forms and client-side interaction.
- Call backend endpoints through a centralized typed API client.
- Handle loading, empty, validation, success and error states.
- Never contain database credentials or private server secrets.

### Backend

- Own business rules, authentication and authorization.
- Validate and sanitize incoming data.
- Read and write database records through Prisma.
- Enforce public/admin access policies.
- Apply rate limits to public forms and authentication endpoints.
- Log errors without exposing secrets or sensitive information.

## 10. Design and reference requirements

The requested visual reference is `https://getartcraft.com/`.

Before implementing the visual design, inspect the reference website in a browser. Record its layout patterns, typography, spacing, color usage, transitions, hover behavior, scroll behavior and distinctive circular/orbital animation. If the reference cannot be inspected, ask the project owner for screenshots or a screen recording; do not claim pixel-perfect matching without evidence.

Create an original Python Training Ranchi design inspired by the reference's visual language. Do not copy its source code, brand identity, text, logo, proprietary illustrations or images.

Design direction:
- Premium, clean light interface.
- Clear typography and generous whitespace.
- Consistent header, footer, buttons, cards and form styles.
- Responsive desktop, tablet and mobile behavior.
- Subtle, purposeful motion rather than animation everywhere.
- Preserve the distinctive circular rotation effect as a specific design requirement, after inspecting the reference behavior.
- Use original Python-related visuals and iconography.
- Respect `prefers-reduced-motion`; provide a reduced-motion experience.
- Avoid layout shifts and animation that harms readability or performance.

## 11. Security requirements

- Hash admin passwords using a modern password-hashing algorithm such as Argon2id or bcrypt with appropriate settings.
- Use secure, HTTP-only, same-site cookies for browser authentication where applicable.
- Configure CORS to allow only approved frontend origins in production.
- Keep secrets in environment variables; commit only `.env.example`.
- Validate all request bodies, query parameters and route parameters.
- Rate-limit login, enquiry and contact endpoints.
- Add spam protection to public forms.
- Restrict file type and size for uploads; generate safe storage names.
- Enforce admin authorization on every protected backend endpoint.
- Avoid exposing stack traces, password hashes, tokens or internal errors.
- Add audit logging for important admin changes when appropriate.

## 12. Environment and local development

Suggested local ports:
- Frontend: `3001`
- Backend: `3000`
- API base URL: `http://localhost:3000/api/v1`

Example environment variables (use placeholders only):

Frontend:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api/v1
```

Backend:
```env
PORT=3000
API_PREFIX=api/v1
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE
FRONTEND_ORIGIN=http://localhost:3001
JWT_ACCESS_SECRET=replace-with-a-long-random-secret
```

Root `.env.example` should explain which application owns each variable. Never commit real `.env` files or credentials.

## 13. Implementation phases

1. **Foundation:** create separate frontend and backend applications, linting, TypeScript configuration, environment examples and health endpoint.
2. **Database:** configure PostgreSQL and Prisma; create initial schema, migration and safe seed process.
3. **Authentication:** admin login/logout/current-user endpoint and protected admin APIs.
4. **Design system:** typography, colors, spacing, reusable UI components, public layout and admin layout.
5. **Reference analysis and homepage:** inspect the reference, document animation behavior, then implement the original homepage and circular motion.
6. **Public pages:** courses, course details, blog, article and contact.
7. **Admin features:** course management, blog management, enquiries, contact submissions and dashboard summary.
8. **Quality:** tests, accessibility, SEO, performance and security checks.
9. **Deployment:** production environment, migrations, backups, logging and monitoring.

Complete and verify each phase before moving to the next. Do not generate the entire application in one unreviewed pass.

## 14. Coding standards and AI-agent workflow

These rules apply to GitHub Copilot, OpenCode, Codex, Antigravity and human contributors:

1. Read this architecture document and `AGENTS.md` before making changes.
2. Inspect the existing repository before creating, deleting or replacing files.
3. Implement only the requested phase or task.
4. Do not change the agreed frontend/backend separation without approval.
5. Keep controllers thin; put business logic in services.
6. Use DTOs, typed API responses and clear error handling.
7. Do not duplicate API URLs or fetch logic throughout components.
8. Do not add dependencies without a clear need.
9. Do not fabricate course fees, trainer biographies, testimonials, student outcomes or placement claims. Use clearly labelled placeholders until approved content is supplied.
10. Add or update tests for changed behavior.
11. Run lint, type checking, relevant tests and production builds before reporting completion.
12. Update relevant documentation when routes, APIs, database schema or architecture change.
13. Report files changed, commands run, test results and any remaining limitations.
14. Ask before destructive database operations, production changes or major architectural changes.

## 15. Definition of done

A feature is complete only when:
- Its UI works on mobile and desktop.
- Loading, empty, success and error states are handled.
- Backend validation and authorization are implemented where required.
- Database changes have a Prisma migration.
- Relevant tests pass.
- No secrets or real credentials are committed.
- Documentation is updated where necessary.
- Lint, type checks and production build pass, or any existing blockers are clearly reported.
