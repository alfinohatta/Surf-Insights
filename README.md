# Surf Insights - Next.js Starter

This is a Next.js project bootstrapped with `create-next-app`, designed as a modern, responsive landing page for a fictional company, "Surf Insights."

## Project Overview

The project is built with a focus on modern web development practices, featuring a clean and vibrant design, 3D graphics, and a fully responsive layout. It serves as a great starting point for building a professional company website or marketing page.

### Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (v15) with App Router
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with [shadcn/ui](https://ui.shadcn.com/) for pre-built components
- **3D Graphics**: [Three.js](https://threejs.org/) for rendering interactive 3D elements
- **UI/UX**: `lucide-react` for icons, `embla-carousel-react` for carousels
- **Forms**: `react-hook-form` with `zod` for validation
- **Linting & Formatting**: ESLint and TypeScript for code quality

## Project Structure

The project follows a standard Next.js App Router structure:

```
.
├── src/
│   ├── app/                 # Main application routes and pages
│   │   ├── globals.css      # Global CSS styles
│   │   ├── layout.tsx       # Root layout component
│   │   └── page.tsx         # The main landing page component
│   ├── components/          # Reusable React components
│   │   ├── sections/        # Components for each section of the landing page
│   │   ├── ui/              # UI components from shadcn/ui
│   │   ├── 3d-scene.tsx     # The Three.js 3D rendering component
│   │   ├── footer.tsx       # The site-wide footer
│   │   ├── header.tsx       # The site-wide header
│   │   └── logo.tsx         # The SVG logo component
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions and constants
│   └── ...
├── public/                  # Static assets
├── package.json             # Project dependencies and scripts
└── ...
```

## Getting Started

Follow these steps to get the project up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 20.x or later recommended)
- [npm](https://www.npmjs.com/) or another package manager like [yarn](https://yarnpkg.com/) or [pnpm](https://pnpm.io/)

### Installation

1.  **Clone the repository** (or download the source code):

    ```bash
    git clone <repository-url>
    cd <project-directory>
    ```

2.  **Install dependencies**:

    Using npm:
    ```bash
    npm install
    ```

### Running the Development Server

Once the dependencies are installed, you can start the local development server:

```bash
npm run dev
```

This will start the development server, typically on `http://localhost:9002`. You can open this URL in your web browser to see the application running.

The page will automatically reload as you make changes to the source files.

## Available Scripts

- `npm run dev`: Starts the Next.js development server with Turbopack for faster performance.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts a production server. You must run `build` first.
- `npm run lint`: Lints the codebase using Next.js's built-in ESLint configuration.
- `npm run typecheck`: Runs the TypeScript compiler to check for type errors.
