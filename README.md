# Pakistan Legal Nexus (PLN) - Frontend

This is the frontend application for the Pakistan Legal Nexus, a comprehensive digital platform for Lawyers, Litigants, and Law Clerks.

## Tech Stack
- **Framework**: React (Vite)
- **Styling**: TailwindCSS + shadcn/ui
- **Icons**: Lucide React
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Internationalization**: i18next

## Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Bun](https://bun.sh/) (Recommended package manager)

## Getting Started

### 1. Install Dependencies
All project dependencies are listed in `package.json`. Run the following command to install them:

```bash
bun install
# or if using npm
npm install
```

### 2. Run Development Server
Start the local development server:

```bash
bun run dev
# or
npm run dev
```

The application will be available at `http://localhost:5173` (or similar port).

## Project Structure
- `src/pages`: Main application pages (Dashboard, Cases, Chat, etc.)
- `src/components`: Reusable UI components (Sidebar, Header, Modals)
- `src/store`: Global state management (Auth, Theme)
- `src/lib`: Utility functions and configuration

## Key Features (MVP)
- **Role-Based Access**: Lawyer, Litigant, and Clerk views.
- **Case Management**: "My Cases" list, details, and document uploads.
- **Legal Research**: Search interface for Case Laws and Bare Acts.
- **Chat**: Real-time chat interface (currently mocked).
- **Marketplace**: Buy/Sell platform for legal professionals.

## Next Steps (Backend Integration)
This frontend currently uses mock data. The next phase involves connecting it to a Node.js/MongoDB backend. See `project_status_report.md` for details.
