# Industrial Control Dashboard - ENCONNEX EDGERACK

## Overview

This is an industrial control dashboard application for monitoring and controlling ENCONNEX EDGERACK cooling units. The application provides real-time sensor data visualization, event logging, and system configuration management through a modern web interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

- **January 21, 2025**: Implemented live time functionality in status banner
  - Added real-time clock showing current time (updates every second)
  - Added live uptime counter starting from system initialization
  - Enhanced status banner with both current time and system uptime display
- **January 21, 2025**: Developed dedicated Cooling Unit page with detailed readings
  - Created expandable sections for States, Temperatures/Humidity, Fans/Motors, and Other Metrics
  - Added expand/collapse all functionality with visual indicators
  - Integrated real sensor data display with professional metric cards
- **January 21, 2025**: Added export functionality for events log
  - Implemented download buttons for both .txt and .csv file formats
  - Created professional formatting with system branding and timestamps
  - Added automatic file naming with date stamps

## System Architecture

The application follows a full-stack architecture with a clear separation between frontend, backend, and data layers:

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with a custom dark theme optimized for industrial environments
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Real-time Updates**: WebSocket connection for live sensor data

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API with real-time WebSocket support
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon Database)

### Build System
- **Frontend Bundler**: Vite with React plugin
- **Backend Bundler**: ESBuild for production builds
- **Development**: Hot module replacement with Vite dev server

## Key Components

### Dashboard Components
1. **HeaderNavigation**: Top navigation bar with brand identity and user menu
2. **StatusBanner**: Real-time device status indicator with live connection status
3. **CabinetMonitor**: Displays sensor signals (alarm, door, water, smoke sensors) and event logs
4. **CoolingUnitControl**: Interactive controls for power state, control mode, and temperature settings

### Data Models
- **Events**: System event logging with timestamps and descriptions
- **SensorData**: Real-time sensor readings (temperature, humidity, fan RPM)
- **CoolingUnitConfig**: System configuration (power, control mode, target temperature)
- **SensorSignals**: Safety sensor status (alarms, door, water, smoke detection)

### Storage Layer
- **Production**: PostgreSQL database with Drizzle ORM
- **Development**: In-memory storage implementation for rapid development
- **Migrations**: Drizzle Kit for database schema management

## Data Flow

1. **Real-time Data**: Sensor data flows through WebSocket connections for immediate UI updates
2. **Configuration Changes**: User interactions trigger API calls that update the database and broadcast changes
3. **Event Logging**: System events are captured and stored with full audit trail
4. **Fallback Polling**: 5-second polling interval as backup to WebSocket connectivity

## External Dependencies

### UI Framework
- **Radix UI**: Accessibility-focused primitive components
- **Tailwind CSS**: Utility-first styling framework
- **Lucide React**: Icon library optimized for React

### Data Management
- **TanStack Query**: Server state synchronization and caching
- **Drizzle ORM**: Type-safe database operations
- **Neon Database**: Serverless PostgreSQL hosting
- **Zod**: Runtime type validation and schema definition

### Development Tools
- **TypeScript**: Static type checking
- **Vite**: Fast development server and build tool
- **ESBuild**: High-performance JavaScript bundler

## Deployment Strategy

### Development Environment
- **Hot Reload**: Vite dev server with HMR for rapid iteration
- **Type Checking**: Real-time TypeScript validation
- **Database**: In-memory storage for local development

### Production Build
- **Frontend**: Vite build generates optimized static assets
- **Backend**: ESBuild bundles Node.js application
- **Database**: PostgreSQL with connection pooling
- **Static Assets**: Served directly by Express in production

### Environment Configuration
- **Database URL**: Configurable via `DATABASE_URL` environment variable
- **Development Mode**: Automatic detection with appropriate tooling
- **Replit Integration**: Built-in support for Replit hosting environment

The application is designed for high reliability in industrial environments with real-time monitoring capabilities, comprehensive error handling, and a professional dark theme interface optimized for control room usage.