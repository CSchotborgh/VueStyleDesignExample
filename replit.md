# Industrial Control Dashboard - ENCONNEX EDGERACK

## Overview
This industrial control dashboard monitors and manages ENCONNEX EDGERACK cooling units. It provides real-time sensor data visualization, event logging, and system configuration through a modern web interface. The project aims to deliver a highly reliable, professional-grade monitoring solution for industrial environments, optimized for control room usage.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture
The application features a full-stack architecture with distinct frontend, backend, and data layers.

### Frontend Architecture
- **Framework**: React 18 with TypeScript, with an implemented compatibility architecture for gradual migration to Vue.js (using Vue 3, Composition API, Pinia for state management, and Vue Router).
- **Styling**: Tailwind CSS, supporting a three-theme system (Light, Dark, Super Dark) optimized for industrial environments, including a diagonal gradient system and static white borders in Super Dark mode.
- **UI Components**: Radix UI primitives with shadcn/ui component library, supporting consistent styling across themes (e.g., slate blue for light theme elements, dual-color system for super dark mode).
- **State Management**: TanStack Query (React Query) for server state management; Pinia for Vue.js state management.
- **Routing**: Wouter for lightweight client-side routing; Vue Router for Vue.js.
- **Features**: Collapsible sections, dynamic color-coding for metrics (e.g., Load Averages, CPU usage), enhanced status banner with interactive time display and industrial terminology, a dedicated Cooling Unit page with detailed readings, and a dynamic login control system with IAM role management and "Forgot Password" functionality.

### Backend Architecture
- **Runtime**: Node.js with Express.js.
- **Language**: TypeScript with ES modules.
- **API Pattern**: RESTful API with real-time WebSocket support.
- **Database ORM**: Drizzle ORM.
- **Database**: PostgreSQL (configured for Neon Database).

### Build System
- **Frontend Bundler**: Vite (React plugin).
- **Backend Bundler**: ESBuild.
- **Development**: Hot module replacement.

## External Dependencies
### UI Framework
- **Radix UI**: Accessibility-focused primitive components.
- **Tailwind CSS**: Utility-first styling framework.
- **Lucide React**: Icon library.

### Data Management
- **TanStack Query**: Server state synchronization and caching.
- **Drizzle ORM**: Type-safe database operations.
- **Neon Database**: Serverless PostgreSQL hosting.
- **Zod**: Runtime type validation and schema definition.

### Development Tools
- **TypeScript**: Static type checking.
- **Vite**: Fast development server and build tool.
- **ESBuild**: High-performance JavaScript bundler.

### APIs/Services
- **External Cooling Unit API**: Primary data source at `https://10.36.9.235/cooling` for real-time sensor data, with graceful fallback to local data.
- **WebSockets**: For real-time sensor data updates.