# Overview

SmartHome AI is a comprehensive home automation dashboard that combines IoT device control, AI-powered voice commands, face recognition authentication, and real-time security monitoring. The application provides a unified interface for managing smart home devices across different rooms, processing voice commands through AI, and maintaining security through facial recognition and event monitoring.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript for type safety and better development experience
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **Real-time Communication**: WebSocket integration for live updates from IoT devices and security events

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript for consistent type safety across the full stack
- **Real-time Features**: WebSocket server for bidirectional communication with clients
- **Data Layer**: In-memory storage implementation with interface for future database integration
- **Development Setup**: Vite for fast development builds and hot module replacement

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe schema definitions
- **Schema Structure**: 
  - Users table with face recognition ID support
  - Devices table with JSON status field for flexible device-specific data
  - Rooms table for organizing devices by location
  - Security events table for monitoring and logging
  - Voice commands table for AI interaction history
- **Migration Strategy**: Drizzle Kit for schema migrations and database management

## Authentication & Security
- **Face Recognition**: Biometric authentication system with external API integration
- **Security Monitoring**: Real-time event tracking for motion detection, door sensors, and camera activity
- **Event Management**: Severity-based alerting system with acknowledgment workflow

## Device Control System
- **IoT Integration**: Abstracted device control service supporting multiple device types (lights, thermostats, cameras, locks)
- **Device Capabilities**: Flexible capability system supporting brightness, color, temperature controls
- **Status Management**: JSON-based status storage for device-specific state information
- **Room Organization**: Hierarchical device management grouped by room locations

## AI Integration
- **Voice Processing**: OpenAI Whisper for speech-to-text transcription
- **Natural Language Understanding**: GPT-5 for interpreting voice commands and generating responses
- **Device Command Translation**: AI-powered conversion of natural language to device control actions
- **Audio Response**: Text-to-speech capability for voice feedback

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React, React DOM, Vite for frontend development
- **UI Components**: Radix UI primitives with shadcn/ui styling system
- **TypeScript**: Full-stack type safety with strict compilation settings

## Database & ORM
- **Neon Database**: Serverless PostgreSQL database service
- **Drizzle ORM**: Type-safe database operations with automatic migrations
- **Connection Pooling**: @neondatabase/serverless for optimized database connections

## AI & Machine Learning Services
- **OpenAI API**: GPT-5 for natural language processing and Whisper for speech recognition
- **Face Recognition API**: External service integration for biometric authentication
- **Voice Processing**: Audio recording and playback capabilities through browser APIs

## Real-time Communication
- **WebSocket**: Native WebSocket implementation for real-time device updates
- **Server-Sent Events**: Fallback for one-way real-time communication

## Development Tools
- **Build System**: Vite with React plugin for fast development and optimized production builds
- **Code Quality**: ESLint and TypeScript for code consistency and error prevention
- **Styling**: PostCSS with Tailwind CSS for utility-first styling approach

## External API Integrations
- **IoT Device Protocols**: Abstracted support for Zigbee, Z-Wave, and WiFi-based smart home devices
- **Cloud Services**: Environment-based configuration for production deployment
- **Session Management**: Connect-pg-simple for PostgreSQL-backed session storage