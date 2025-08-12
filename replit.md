# Overview

This is a full-stack React application that integrates with Google's Gemini AI to provide educational tools for communication learning. The application features a modern UI built with React, TypeScript, and Tailwind CSS on the frontend, with an Express.js backend that handles AI-powered content generation. The system offers multiple AI-driven features including quiz generation, text summarization, report creation, feedback systems, learning recommendations, and quiz evaluation.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built as a single-page application using:
- **React 18** with TypeScript for component-based UI development
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for lightweight client-side routing instead of React Router
- **TanStack Query** for server state management, caching, and API interactions
- **Tailwind CSS** with **shadcn/ui** component library for consistent styling
- **Radix UI** primitives for accessible, unstyled components

The architecture follows a modular approach with:
- Modal-based interfaces for each AI feature
- Reusable UI components following shadcn/ui patterns
- Custom hooks for mobile detection and toast notifications
- Centralized API client with error handling

## Backend Architecture
The server uses Express.js with TypeScript:
- **RESTful API design** with dedicated routes for each AI service
- **Gemini AI integration** through Google's GenAI SDK for content generation
- **Middleware-based request handling** with automatic logging and error handling
- **Development-optimized setup** with Vite integration for SSR during development

Key services include:
- Quiz generation with customizable question counts and types
- Text summarization with multiple format options (executive, academic, detailed, key points)
- Report generation for various document types
- AI-powered feedback and evaluation systems
- Personalized learning recommendations

## Data Storage Solutions
The application uses a hybrid approach:
- **Drizzle ORM** configured for PostgreSQL with schema definitions for users, quizzes, summaries, and reports
- **In-memory storage** implementation for development/testing with a future path to PostgreSQL
- **Database migrations** managed through Drizzle Kit
- **Session management** prepared with connect-pg-simple for PostgreSQL sessions

Database schema includes:
- Users table with authentication fields
- Content tables for quizzes, summaries, and reports with JSON storage for flexible content
- Timestamp tracking for all generated content

## Authentication and Authorization
Currently implements:
- Basic user storage interface with username/password fields
- In-memory user management for development
- Prepared infrastructure for session-based authentication
- User creation and lookup methods ready for production scaling

## External Dependencies

### AI Services
- **Google Gemini AI (GenAI)** - Primary AI service for content generation, text analysis, and educational content creation
- **Gemini-2.5-flash model** - Specific model used for fast, high-quality text generation

### UI and Styling
- **shadcn/ui** - Component library built on Radix UI primitives
- **Radix UI** - Comprehensive collection of accessible, unstyled components
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Lucide React** - Icon library for consistent iconography

### Database and ORM
- **Drizzle ORM** - Type-safe ORM for database operations
- **@neondatabase/serverless** - Serverless PostgreSQL database driver
- **Neon Database** - Prepared for PostgreSQL hosting (referenced in connection setup)

### Development and Build Tools
- **Vite** - Fast build tool and development server
- **TypeScript** - Type safety and developer experience
- **ESBuild** - Fast JavaScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal** - Development error handling
- **@replit/vite-plugin-cartographer** - Replit-specific development tools

### Form Handling and Validation
- **React Hook Form** - Form state management and validation
- **@hookform/resolvers** - Validation resolvers for form schemas
- **Zod** - Schema validation library
- **drizzle-zod** - Integration between Drizzle ORM and Zod schemas

### Utility Libraries
- **date-fns** - Date manipulation and formatting
- **clsx** and **class-variance-authority** - Conditional CSS class handling
- **cmdk** - Command palette and search functionality

The application is configured for deployment on Replit with specific development tools and is structured to scale from development to production environments.