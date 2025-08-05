# Industrial Control Dashboard - ENCONNEX EDGERACK

An advanced industrial control dashboard for the ENCONNEX EDGERACK system, providing comprehensive real-time monitoring and management of cooling, networking, and system performance with intelligent diagnostics.

## Features

- **Real-time Monitoring**: Live sensor data visualization for cooling units, temperatures, humidity, and system performance
- **Multi-theme Support**: Light, Dark, and Super Dark modes optimized for industrial environments
- **Professional UI**: Modern React interface with Tailwind CSS and Radix UI components
- **Vue.js Ready**: Complete Vue.js architecture available for future migration
- **Database Integration**: PostgreSQL with Drizzle ORM for data persistence
- **WebSocket Support**: Real-time updates via WebSocket connections

## Tech Stack

- **Frontend**: React 18 with TypeScript, Tailwind CSS, Radix UI
- **Backend**: Node.js with Express.js
- **Database**: PostgreSQL (Neon Database)
- **ORM**: Drizzle ORM
- **Build Tool**: Vite
- **State Management**: TanStack Query (React Query)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/industrial-control-dashboard.git
cd industrial-control-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```
Edit `.env` with your database connection details and API keys.

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Environment Variables

Create a `.env` file with the following variables:

```
DATABASE_URL=postgresql://username:password@host:port/database
VITE_API_BASE_URL=http://localhost:5173
```

## Project Structure

```
├── client/               # Frontend React application
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   └── lib/          # Utilities and configurations
├── server/               # Backend Express application
├── shared/               # Shared types and schemas
└── vue-components/       # Vue.js components (migration ready)
```

## Development

- **Frontend**: React with TypeScript, hot reload enabled
- **Backend**: Express.js with TypeScript, auto-restart on changes
- **Database**: PostgreSQL with Drizzle ORM migrations

## Deployment

The application is designed to work with Replit Deployments. Simply push your changes and deploy through the Replit interface.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is proprietary software for ENCONNEX EDGERACK systems.