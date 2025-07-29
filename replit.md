# Industrial Control Dashboard - ENCONNEX EDGERACK

## Overview

This is an industrial control dashboard application for monitoring and controlling ENCONNEX EDGERACK cooling units. The application provides real-time sensor data visualization, event logging, and system configuration management through a modern web interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

- **January 29, 2025**: Completed comprehensive CSS documentation project with function commenting
  - Added detailed comments to all CSS rules and functions throughout the entire application
  - Documented SystemMonitor utility functions: getUsageColor, getWearLevelColor, getProgressBarColor, getLoadAverageColor, formatBytes
  - Enhanced Button component with comprehensive CVA variant explanations and accessibility documentation
  - Added NetworkMonitor function comments: getStatusIcon, getStatusColor for network status management
  - Documented ThemeProvider with complete context management and theme switching functionality
  - Enhanced CabinetMonitor utility functions: formatTimestamp, downloadAsText, downloadAsCSV, getSensorStatus, formatSensorValue
  - Added comprehensive utils.ts documentation for cn() class merging utility with conflict resolution details
  - All CSS rules, utility functions, and component styling systems now include detailed explanations
  - Documentation covers theme-specific behavior, industrial monitoring requirements, and accessibility features
  - Enhanced code maintainability with clear explanations of styling logic and color coding systems
- **January 29, 2025**: Implemented Vue.js compatibility architecture with complete migration framework
  - Created comprehensive Vue.js application structure with Composition API and TypeScript
  - Built Pinia store for centralized state management with reactive sensor data and system status
  - Developed Vue.js composables for data fetching (useDashboardData) and system uptime tracking
  - Converted main Dashboard component to Vue.js Single File Component format
  - Implemented ThemeProvider.vue with three-theme system (Light/Dark/Super Dark) preservation
  - Created Vue Router integration structure with file-based routing
  - Added Vue.js entry point (main.vue.ts) with Pinia and router configuration
  - Established complete migration path from React to Vue.js while preserving all functionality
  - Installed Vue.js dependencies: vue, @vitejs/plugin-vue, vue-tsc, @vueuse/core, @headlessui/vue, pinia, vue-router
  - Created VUE_MIGRATION_GUIDE.md with detailed implementation strategy and component conversion examples
  - Maintained existing React functionality alongside Vue.js structure for gradual migration capability
  - Preserved diagonal gradient system and static white border requirements in Vue.js theme implementation
- **January 24, 2025**: Completed light theme slate blue styling system with consistent header, buttons, and modals
  - Added header-specific CSS variables for light theme with darker slate blue background (hsl(215, 20%, 30%))
  - Updated all buttons, modals, and events log download buttons to use slate blue color scheme
  - Implemented white header text on slate blue background for proper contrast and readability
  - Updated navigation text, brand text, and user greeting to use white/light gray colors
  - Maintained white page backgrounds and proper text readability for clean professional appearance
  - Kept proper color coding for status indicators (green/red/yellow/blue) on slate blue button backgrounds
  - Header styling now consistent between light and dark themes while maintaining white page backgrounds
  - Super dark mode continues to use borderless header design with diagonal gradients
- **January 23, 2025**: Completed Super Dark Mode static border system with enhanced modal focus
  - Made all white border lines permanently static in Super Dark Mode (always visible)
  - Reversed hover behavior: borders remain white, only backgrounds become transparent on hover
  - Added opaque modal focus on rollover for enhanced readability
  - Removed all hover effects from StatusBanner timestamp element to maintain completely static appearance
  - Eliminated pixel shifting by removing all transform properties and standardizing hover states
  - Fixed body movement during hover interactions by removing translateY(), scale(), and box-shadow effects
  - Standardized all hover states to use transparent backgrounds with consistent 2px white borders
  - Removed all gradient hover effects in super dark mode as requested
  - Applied uniform border thickness (2px) across all interactive elements for layout stability
  - Eliminated transform properties: translateY(-2px), translateY(-1px), scale(1.05) that caused pixel shifting
  - Consistent hover system: transparent backgrounds with white border highlights only
  - Fixed navigation button border inconsistencies that contributed to layout movement
  - All UI elements now maintain stable dimensions during hover interactions
- **January 22, 2025**: Fixed navigation button layout shift and enhanced super dark mode with dual-color system and hybrid theming
  - Fixed padding issue that caused body movement when hovering over navigation buttons
  - Added transparent borders to navigation buttons by default to prevent layout shift during hover
  - Removed border lines from header navigation button hover states in super dark mode for clean borderless effect
  - Combined dark mode text colors with super dark mode gradient backgrounds for optimal readability
  - Dual color system: Green #339966 for active states, White #ffffff for live data elements
  - Active elements (green): navigation states, status indicators, success badges, enabled/running states, mode tags, gauges and progress indicators, sensor status result text (No/CLOSED/OK)
  - Live data (white): realtime numbers, sensor readings, measurements, system metrics including temperature, humidity, pressure, voltage, RPM, CPU usage, memory, uptime, load averages
  - Hybrid approach uses dark mode's proven text styling (hsl values) with super dark gradient backgrounds
  - Uses CSS variables --active-text: #339966 and --live-data-text: #ffffff for consistent theming
  - Maintains white 1px pinstripe borders throughout all UI elements
  - Implemented comprehensive hover states for all UI elements using authentic super dark mode gradients #060511 and #0c0826
  - All interactive elements (cards, buttons, inputs, status pills) provide smooth visual feedback with proper gradient consistency
  - Events log table headers updated to maintain gradient theme coherence with super dark mode color palette
- **January 22, 2025**: Implemented three-theme system with day/night/super-dark modes
  - Created ThemeProvider context with localStorage persistence for Light/Dark/Super Dark themes
  - Added ThemeToggle component with sun/moon/circle icons cycling through all three themes
  - Light theme: Monochrome interface with black buttons, icons, and text on white/light backgrounds
  - Dark theme: Existing navy industrial color scheme for professional monitoring
  - Super Dark theme: Deep black interface with white buttons and borders for maximum contrast
  - Enhanced light theme to use only black colors for all buttons, icons, pinstripes, and status pills (no color coding)
  - All cooling unit section indicators (States, Control, Temperatures, Fans/Motors, Metrics, Alarms) use monochrome styling
  - Fixed light theme readability for download buttons and events log table headers with proper contrast
  - Extended monochrome styling to Cooling Unit Control section including all status badges, timestamps, and form elements
  - Fixed supply air indicator readability by using white background with black text and border instead of solid black
  - Enhanced input field readability with proper focus states, placeholder colors, and black text on white backgrounds
  - Fixed table header hover states and text visibility for better readability in light theme
  - Enhanced super dark mode with pure white text, buttons, and border lines on deep black background
  - Added diagonal gradient background to super dark mode using #000000 to #000033 for ultimate visual depth
  - Extended gradient styling to header and card backgrounds in super dark mode
  - Applied diagonal gradient to all buttons and interactive elements in super dark mode with #000000 to #000033 gradient
  - Comprehensive gradient system covers all UI elements including status indicators, color variants, utility backgrounds, and hover states
  - Theme cycling: Light → Dark → Super Dark → Light for easy access to all options
  - Configured Tailwind CSS with full dark mode class support for all theme variants
  - All themes maintain consistent UI functionality while providing distinct visual experiences

- **January 21, 2025**: Created separate WEAR LEVEL DESCRIPTION display in system section
  - Split WEAR LEVEL DESCRIPTION from Flash Wear Level into dedicated section
  - Positioned side-by-side with Flash Wear Level in grid layout
  - Added FileText icon for visual distinction
  - Shows status like "New (<=10%)" based on wear level percentage
- **January 21, 2025**: Completed "Forgot Password" form with username and MAC address verification
  - Created full forgot password interface accessible from "Lost User ID?" link
  - Added username input field with proper validation
  - Implemented MAC address input with automatic formatting (removes colons/spaces)
  - Added example showing MAC format conversion (01:63:42:AD:45:00 → 016342ad4500)
  - Included "Verify MAC" button for password reset process
  - Added "Back to Sign In" option to return to main login form
  - Integrated with existing login modal state management system
- **January 21, 2025**: Added dynamic color coding to Load Averages based on values
  - Green (< 1.5): Good system performance
  - Yellow (1.5-2.4): Moderate load
  - Red (≥ 2.5): High system load
  - Each load average (1min, 5min, 15min) displays individual colors
  - Matches CPU usage color-coding system for consistency
- **January 21, 2025**: Redesigned "ACTIVELY CONTROLLING" section to match Cabinet signals layout
  - Changed from toggle switches to status cards matching Cabinet signals format
  - Added Machine, Power, Login Status, and Control Mode cards
  - Used 2-4 column responsive grid (2 cols mobile, 4 cols desktop) matching Cabinet layout
  - Implemented consistent card styling with navy-700 background and borders
  - Shows current status values (ON/OFF/DISABLED/SUPPLY AIR) with color coding
- **January 21, 2025**: Updated Fans/Motors section with all motors running and status indicators
  - Internal Fan: 1,683 RPM, Status: Running
  - External Fan: 1,451 RPM, Status: Running  
  - Condenser Motor: 2,868 RPM, Status: Running
  - Added separate status pills showing "RUNNING" for all three motors
  - Purple pills for RPM values, green pills for status indicators
  - All motors now show active operation with comma-formatted RPM values
- **January 21, 2025**: Set all Cooling Unit sections to expanded by default with updated dynamic values
  - All sections (States, Control, Temperatures/Humidity, Fans/Motors, Other Metrics, Alarm Logs) now expand by default
  - Updated temperature readings: Return Air Temp 62.4°F, Supply Air Temp 63.0°F, Humidity 20%
  - Updated metrics: AC Voltage 207 VAC, EEV Position 300, Low Pressure 15.4 Bar, Compressor Heater 0 A
  - Pill-style format with color-coded sections and responsive flex-wrap layout
  - Real-time data integration allows dynamic updates of sensor readings
- **January 21, 2025**: Resized States section for more compact display
  - Changed grid from 1-3 columns to 2-7 columns (2 mobile, 3 tablet, 4 desktop, 7 xl screens)
  - Reduced card padding from p-8 to p-4 for smaller footprint
  - Decreased text sizes (6xl to lg for values, lg to sm for labels)
  - Reduced status indicator size from 4x4 to 3x3
  - Made Machine button smaller with reduced padding (px-2 py-1) and full width
  - Standardized button sizes across all state cards for consistent layout
- **January 21, 2025**: Made Load Averages numbers dynamic with realistic variations
  - Added periodic updates to load average values every 5 seconds
  - Load averages now change realistically within 0.1 to 3.5 range
  - Values formatted to 2 decimal places for professional display
  - Integrated with existing system status polling mechanism
- **January 21, 2025**: Created separate LOAD AVERAGES display in system section
  - Split LOAD AVERAGES from CPU Usage into dedicated section
  - Positioned side-by-side with CPU Usage in grid layout
  - Added Gauge icon for visual distinction
  - Displays format: "2.06 1.81 1.88" for 1min, 5min, 15min averages
- **January 21, 2025**: Created login control system for modifying controls across dashboard
  - Built reusable LoginControl component with switch toggle and lock/unlock icons
  - Added "LOG IN TO MODIFY CONTROLS" functionality matching POWER control styling
  - Integrated login control on both Dashboard and CoolingUnit pages
  - Login control triggers EdgeRack™ Access modal for authentication
  - Visual indicators show ENABLED/DISABLED status with success/gray colors
  - Lock icon changes to unlock icon when authenticated
- **January 21, 2025**: Enhanced status banner layout with interactive time display and industrial terminology
  - Added small clock icon to indicate clickable time format toggle functionality
  - Repositioned date/time display to right side matching live uptime styling
  - Implemented clickable time format toggle between 24-hour (21:56:42) and 12-hour (9:56:42 PM) formats
  - Moved timestamp behind LOCAL MODE status for better visual balance
  - Added "NTP SYNC" status indicator with green pulsing dot for time synchronization
  - Updated "MODULE CONNECTED" to "MODBUS: Connected" throughout all components
  - Maintained consistent styling with gray text and hover effects for interactive elements
- **January 21, 2025**: Created EdgeRack™ Access login modal with IAM role management
  - Built professional sign-in modal with username/password authentication
  - Added "Remember me" checkbox and "Lost User ID?" recovery option
  - Implemented IAM Enconnex Role creation functionality with trust relationship
  - Integrated Enconnex account ID selection dropdown
  - Included pre-configured API key (f4h6sd3t-jsy63ind-hsgdt7rs-jdhf76st)
  - Added Role ARN input field for AWS IAM integration
  - Created "Hi Admin" credential setup page accessible via "Create user ID" link
  - Provided default admin credentials (admin@edgerack.local / EdgeRack2025Admin!) for initial sign-in
  - Added setup instructions and security recommendations for first-time admin setup
- **January 21, 2025**: Synchronized system uptime functionality across components
  - Created shared useSystemUptime hook for synchronized uptime display
  - Both status banner and dashboard footer now use same live uptime counter
  - System uptime updates every second with consistent formatting
- **January 21, 2025**: Added system uptime and version information footer
  - Implemented live system uptime counter that updates every second
  - Added version, build, and release information display
  - Positioned at bottom of dashboard with professional industrial styling
  - Shows real-time uptime since system initialization
- **January 21, 2025**: Enhanced memory usage with dynamic external API integration
  - Added system status fetching from both primary (192.168.222.184) and secondary (10.36.9.235) APIs
  - Implemented automatic fallback system for memory usage data
  - Added periodic system status updates every 5 seconds
  - Memory usage now attempts to fetch from external endpoints before using local data
- **January 21, 2025**: Completed collapsible functionality for all main sections
  - Added expand/collapse functionality to Cooling Unit, Networking, and System sections
  - Implemented consistent chevron icons with hover effects and tooltips
  - All sections start expanded by default with professional styling
- **January 21, 2025**: Integrated external cooling unit API (https://10.36.9.235/cooling)
  - Updated backend to fetch real-time data from external cooling unit API
  - Implemented graceful fallback to local data when external API is unavailable
  - Added API connection status indicator in status banner
  - Modified all endpoints to attempt external API first, then fallback locally
  - Real-time sensor data now updates from external system every 3 seconds
- **January 21, 2025**: Enhanced UI with visual expand/collapse icons
  - Replaced text-based "[ Expand All ]" with Maximize2/Minimize2 icons
  - Added individual section expand/collapse icons for each cooling unit section
  - Created 48px and 32px icon variants with hover effects and tooltips
  - Updated accordion interface with professional gray transparent styling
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
- **API Pattern**: RESTful API with real-time WebSocket support and external API integration
- **External Integration**: Cooling unit API at https://10.36.9.235/cooling with fallback to local data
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

1. **External API Integration**: Primary data source from cooling unit API at https://10.36.9.235/cooling
2. **Real-time Data**: Sensor data flows through WebSocket connections for immediate UI updates
3. **Configuration Changes**: User interactions sent to external API first, then local storage as backup
4. **Event Logging**: System events are captured and stored with full audit trail
5. **Graceful Fallback**: Automatic fallback to local data when external API is unavailable
6. **Hybrid Polling**: 3-second intervals for external API data with 5-second local backup polling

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