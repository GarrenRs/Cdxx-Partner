# CODEXX Partners Portal

## Overview

CODEXX Partners Portal is a premium bilingual (Arabic/English) SaaS platform that connects digital project managers with partnership opportunities. The platform enables partners to browse available digital projects, apply for partnerships, and manage their ongoing projects through a comprehensive dashboard. Built with a modern tech stack, it emphasizes a sophisticated dark-themed UI with glass morphism effects and seamless RTL/LTR language switching.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server, configured for optimal HMR and build performance
- Client-side routing using Wouter (lightweight alternative to React Router)

**UI Component System**
- Radix UI primitives for accessible, unstyled component foundations
- shadcn/ui component library (New York variant) built on top of Radix UI
- TailwindCSS for utility-first styling with custom design tokens
- Framer Motion for animations and transitions
- Class Variance Authority (CVA) for managing component variants

**Design System**
- **Typography**: Cairo font family (Google Fonts) for authentic bilingual support
- **Color Scheme**: Premium dark theme with gold accents, defined via CSS custom properties
- **Layout**: Responsive grid system with mobile-first approach
- **Bilingual Support**: Full RTL/LTR switching with dedicated LanguageContext provider
- **Glass Morphism**: Backdrop blur effects for modern card-based layouts

**State Management**
- TanStack Query (React Query) for server state management and caching
- React Context API for language preferences and global UI state
- Local storage for persisting user language preference

**Form Handling**
- React Hook Form for performant form management
- Zod for runtime schema validation
- @hookform/resolvers for integrating Zod with React Hook Form

### Backend Architecture

**Runtime & Framework**
- Node.js with Express.js as the HTTP server
- TypeScript throughout the entire codebase
- ES Modules (type: "module" in package.json)

**Database Layer**
- PostgreSQL as the primary relational database
- Drizzle ORM for type-safe database queries and schema management
- Neon serverless PostgreSQL driver (@neondatabase/serverless) with WebSocket support
- Database connection pooling for efficient resource management

**Session Management**
- Express-session with connect-pg-simple for PostgreSQL-backed session storage
- Sessions stored in dedicated `sessions` table with automatic TTL handling
- 7-day session lifetime with secure, HTTP-only cookies

**Data Models**
The schema (shared/schema.ts) defines the following core entities:
- **Users**: Authentication data and profile information
- **Partners**: Extended user profiles with partnership details (level, bio, active projects)
- **Projects**: Digital projects available for partnership (bilingual content, tech stack, requirements, status)
- **Partner Applications**: Application submissions linking users to projects
- **Profits**: Financial tracking for partner earnings
- **Maintenance Logs**: Project maintenance and update records
- **User Performance Stats**: Analytics for partner performance metrics

**API Design**
- RESTful API endpoints organized by resource type
- Authentication middleware protecting private routes
- Consistent JSON response format with error handling
- Request/response logging for debugging

### Authentication & Authorization

**Replit Auth Integration**
- OpenID Connect (OIDC) authentication via Replit's identity provider
- Passport.js strategy for OIDC flow integration
- JWT tokens with refresh token support
- User profile data synchronized with local database on authentication
- Protected routes requiring authenticated session

**Authorization Model**
- Role-based access through partner levels (level_1, level_2, level_3)
- Session-based authorization for API endpoints
- Middleware pattern for route protection (isAuthenticated)

### External Dependencies

**Third-Party Services**
- **Replit Authentication**: OIDC-based authentication service
- **Neon Database**: Serverless PostgreSQL hosting
- **Google Fonts**: Cairo font family delivery

**Key NPM Packages**
- **UI/UX**: @radix-ui/* (20+ component primitives), framer-motion, cmdk, vaul
- **Data Fetching**: @tanstack/react-query
- **Forms**: react-hook-form, @hookform/resolvers, zod
- **Database**: drizzle-orm, drizzle-zod, @neondatabase/serverless
- **Authentication**: passport, openid-client, express-session, connect-pg-simple
- **Utilities**: date-fns, nanoid, memoizee, clsx, tailwind-merge

**Development Tools**
- TypeScript for static type checking
- Vite plugins for Replit integration (@replit/vite-plugin-*)
- ESBuild for server-side bundling in production
- Drizzle Kit for database migrations and schema management

### Deployment Architecture

**Development Mode**
- Vite dev server with HMR for client
- tsx for running TypeScript server directly
- Middleware mode integration between Express and Vite

**Production Build**
- Client: Vite builds to dist/public
- Server: ESBuild bundles to dist/index.js with external packages
- Static file serving from Express for client assets
- Environment-based configuration (NODE_ENV)

**Environment Variables**
- DATABASE_URL: PostgreSQL connection string (required)
- SESSION_SECRET: Session encryption key (required)
- ISSUER_URL: OIDC provider URL (defaults to Replit)
- REPL_ID: Replit workspace identifier
- REPLIT_DOMAINS: Allowed domains for CORS