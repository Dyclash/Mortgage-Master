# Mortgage Calculator Pro

## Overview

A cross-platform mortgage calculator application built with React Native and Expo. The app allows users to calculate monthly mortgage payments, view payment breakdowns with visual charts, and generate PDF reports. All calculations are performed client-side with no user authentication required.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React Native with Expo SDK 54
- **Navigation**: React Navigation with native stack navigator (single screen SPA-style)
- **State Management**: React useState for local form state, TanStack React Query available for server state
- **Styling**: React Native StyleSheet with custom theme system supporting light/dark modes
- **Animations**: React Native Reanimated for smooth UI interactions
- **Charts**: Custom SVG-based charts using react-native-svg (DonutChart for payment breakdown, AmortizationChart for loan balance over time)

### Backend Architecture
- **Server**: Express.js with TypeScript
- **Purpose**: Primarily serves static assets and provides API structure (currently minimal API usage as calculations are client-side)
- **CORS**: Dynamic CORS configuration for Replit deployment domains

### Project Structure
- `client/` - React Native/Expo application code
  - `components/` - Reusable UI components (ThemedText, ThemedView, Button, Card, Charts, FormInput)
  - `screens/` - Screen components (CalculatorScreen is the main screen)
  - `navigation/` - Navigation configuration
  - `hooks/` - Custom hooks (useTheme, useScreenOptions, useColorScheme)
  - `constants/` - Theme definitions and design tokens
  - `lib/` - Utilities (PDF generation, API client)
- `server/` - Express backend
- `shared/` - Shared code between client and server (schema definitions)

### Key Design Decisions

**No Authentication**: This is a utility tool where all mortgage calculations happen locally. No user accounts or data persistence needed.

**Single Screen Architecture**: The app uses a single calculator screen with scrollable sections rather than tab navigation, keeping the interface focused and simple.

**Client-Side Calculations**: All mortgage math (monthly payments, amortization schedules, total interest) is computed in the browser/app, reducing server load and enabling offline functionality.

**PDF Export**: Uses expo-print and expo-sharing to generate and share professional PDF reports of mortgage calculations.

**Theme System**: Comprehensive theming with Colors, Spacing, Typography, and BorderRadius constants supporting automatic light/dark mode switching.

## External Dependencies

### Core Dependencies
- **Expo**: Cross-platform mobile development framework
- **React Navigation**: Navigation library for React Native
- **TanStack React Query**: Data fetching and caching (available but lightly used)

### Database
- **Drizzle ORM**: Database toolkit with PostgreSQL dialect configured
- **PostgreSQL**: Database (configured in drizzle.config.ts, requires DATABASE_URL environment variable)
- **Note**: Current implementation uses in-memory storage (MemStorage class) as a placeholder

### UI/UX Libraries
- **react-native-reanimated**: Smooth animations
- **react-native-svg**: Custom chart rendering
- **react-native-safe-area-context**: Safe area handling
- **react-native-gesture-handler**: Touch gesture support
- **expo-blur**: Glass effect UI elements

### Document Generation
- **expo-print**: PDF generation
- **expo-sharing**: File sharing functionality

### Build Tools
- **TypeScript**: Type safety throughout
- **Babel**: Transpilation with module-resolver for path aliases (@/ and @shared/)
- **ESBuild**: Server bundle building for production