# Invoice Tracker

A modern, responsive web application for managing company invoices, clients, and products. Built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Invoice Management**: Create, view, and manage company invoices
- **Client Directory**: Keep track of all business clients
- **Product Catalog**: Maintain a catalog of products and services
- **Modern UI**: Beautiful, responsive interface with animations
- **Dark Mode Support**: Full dark mode support with system preference detection
- **Toast Notifications**: Real-time feedback with toast notifications
- **Icon Library**: Comprehensive icon set using lucide-react
- **Smooth Animations**: Fluid animations and transitions using framer-motion

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **Sonner** - Toast notification library

## Project Structure

```
src/
├── components/        # Reusable React components
│   ├── Header.tsx    # App header with tab navigation
│   ├── Footer.tsx    # App footer
│   ├── Layout.tsx    # Main layout wrapper
│   ├── Invoices.tsx  # Invoices screen
│   ├── Clients.tsx   # Clients screen
│   ├── Products.tsx  # Products screen
│   └── index.ts      # Component exports
├── App.tsx           # Main app component
├── main.tsx          # Entry point
└── index.css         # Global styles
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Component Architecture

### Layout Structure
```
App
├── Toaster (sonner notifications)
└── Layout
    ├── Header (with tab navigation)
    ├── Main Content (dynamic based on active tab)
    │   ├── Invoices
    │   ├── Clients
    │   └── Products
    └── Footer
```

### Features by Component

**Header**
- Tab navigation (Invoices, Clients, Products)
- Animated tab indicator
- Icon-based navigation items

**Footer**
- Company information
- Quick links
- Copyright information

**Content Screens**
- Empty state placeholders
- Search functionality
- Action buttons for creating new items
- Smooth animations on render

## Styling

The application uses Tailwind CSS for styling with the following customization:

```js
// tailwind.config.js
{
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',   // Blue
        secondary: '#10b981', // Green
        danger: '#ef4444',    // Red
      },
    },
  },
}
```

## Dark Mode

The app automatically detects system preferences and switches between light and dark modes. Components use Tailwind's `dark:` prefix for dark mode styles.

## Animations

Animations are implemented using Framer Motion:
- Page transitions when switching tabs
- Button hover and tap effects
- Staggered animations for list items
- Layout animations for dynamic content

## Toast Notifications

The Sonner library is configured for displaying notifications:
- Position: Top right
- Rich color support
- Theme: System preference
- Close button enabled

## Future Enhancements

- Add invoice creation and editing forms
- Implement client management CRUD operations
- Add product management features
- Database integration
- Export to PDF functionality
- Email notifications
- Multi-user support
- Analytics dashboard

## License

This project is open source and available under the MIT License.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
