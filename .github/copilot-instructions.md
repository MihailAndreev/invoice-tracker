<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Invoice Tracker - Project Setup Complete

## Project Overview
Invoice Tracker is a modern, responsive web application for managing company invoices, clients, and products. Built with React, TypeScript, Vite, and Tailwind CSS.

## Technology Stack
- React 18 with TypeScript
- Vite as build tool
- Tailwind CSS for styling
- Framer Motion for animations
- Lucide React for icons
- Sonner for toast notifications

## Project Structure
```
src/
├── components/        # Reusable UI components
│   ├── Header.tsx    # Navigation header
│   ├── Footer.tsx    # App footer
│   ├── Layout.tsx    # Main layout wrapper
│   ├── Invoices.tsx  # Invoices screen
│   ├── Clients.tsx   # Clients screen
│   ├── Products.tsx  # Products screen
│   └── index.ts      # Component exports
├── App.tsx           # Main application component
├── main.tsx          # Application entry point
└── index.css         # Global styles with Tailwind
```

## Key Features Implemented
- Tab-based navigation in the header
- Header + Footer + Content layout
- Three main screens: Invoices, Clients, Products
- Modern responsive UI with Tailwind CSS
- Smooth animations using Framer Motion
- Icon-based UI elements using Lucide React
- Toast notification system with Sonner
- Dark mode support based on system preferences
- Empty state screens with call-to-action buttons

## Development Guidelines

### Adding New Components
1. Create new component file in `src/components/`
2. Use TypeScript for type safety
3. Apply Tailwind CSS classes for styling
4. Use Lucide React for icons
5. Use Framer Motion for animations
6. Update `src/components/index.ts` to export the component

### Adding New Screens/Tabs
1. Create a new component in `src/components/`
2. Add tab entry to Header.tsx tabs array
3. Add case to App.tsx renderContent() switch statement
4. Update the component exports in index.ts

### Styling Guidelines
- Use Tailwind CSS utility classes
- Follow the color scheme: primary (blue), secondary (green), danger (red)
- Use `dark:` prefix for dark mode support
- Maintain consistent spacing and typography

### Animation Best Practices
- Use Framer Motion for page transitions
- Apply subtle animations to interactive elements
- Use staggered animations for list items
- Keep animation duration consistent (200-300ms)

## Running the Application

### Start Development Server
```bash
npm run dev
```
The app will be available at http://localhost:5173

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Dependencies
- react: ^18.3.1
- react-dom: ^18.3.1
- typescript: ~5.6.3
- vite: ^8.0.8
- tailwindcss: ^3.x
- postcss: ^8.x
- autoprefixer: ^10.x
- framer-motion: Latest
- lucide-react: Latest
- sonner: Latest

## Future Enhancement Areas
- Invoice creation and editing functionality
- Client management CRUD operations
- Product management features
- Database integration
- Export to PDF functionality
- Email integration
- User authentication and multi-user support
- Advanced reporting and analytics

## Notes for Future Development
- The app currently shows empty states for all screens
- Modal/form components will be needed for creating/editing items
- Consider implementing a state management solution (Context API, Redux, or Zustand)
- Database/backend integration needed for data persistence
- API integration patterns should follow REST standards
- Consider adding form validation library (e.g., React Hook Form)
