# Product Explorer Dashboard

A modern, production-ready Next.js application for browsing and exploring products with advanced filtering, search, and favorites functionality. Built with Next.js App Router, TypeScript, and Tailwind CSS.

## 🚀 Features

### Core Features
- **Product Listing**: Responsive grid layout displaying products from [FakeStore API](https://fakestoreapi.com)
  - Product images, titles, prices, and categories
  - Loading skeletons for better UX
  - Comprehensive error handling

- **Search & Filtering**
  - Real-time search by product title (client-side)
  - Category filtering with visual buttons
  - Combined search and filter functionality

- **Product Details Page**
  - Dynamic routing using Next.js App Router (`/products/[id]`)
  - Large product images
  - Full product descriptions
  - Rating display
  - Navigation back to product list

- **Favorites Feature**
  - Mark/unmark products as favorites
  - Persistent storage using localStorage
  - Filter to show only favorited products
  - Visual favorite indicators

- **Responsive Design**
  - Mobile-first approach
  - Optimized for mobile, tablet, and desktop
  - Touch-friendly interactions

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API**: FakeStore API (https://fakestoreapi.com)
- **State Management**: React Hooks + localStorage

## 📋 Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

## 🔧 Setup Instructions

### 1. Clone the Repository
ash
git clone <your-repository-url>
cd frontend_technical_assignment### 2. Install Dependencies

npm install
# or
yarn install
# or
pnpm install### 3. Run Development Server

npm run dev
# or
yarn dev
# or
pnpm dev### 4. Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### 5. Build for Production

npm run build
npm start## 📁 Project Structure


# Assumptions & Trade-offs

## Assumptions

- API Availability: Assumes FakeStore API is always available and returns consistent data structure
- Browser Support: Assumes modern browsers with localStorage and ES6+ support
- User Behavior: Assumes users want client-side filtering for instant feedback
- Data Volume: Assumes product list is manageable for client-side operations (< 1000 items)

##Trade-offs

- Client-side Search/Filtering
    - Pros: Instant feedback, no server round-trips, works offline after initial load
    - Cons: Loads all products upfront, not scalable for large datasets
    - Rationale: Better UX for small-medium datasets, simpler architecture

- localStorage for Favorites
    - Pros: No backend required, fast, works offline
    - Cons: Device-specific, not synced across devices
    - Rationale: Sufficient for MVP, can be upgraded to backend later

- Static Generation for Product Details
    - Pros: Fast page loads, SEO friendly, reduced server load
    - Cons: Requires rebuild for new products
    - Rationale: Good for relatively static product catalogs

- No Backend/API Routes
    - Pros: Simpler deployment, lower costs, faster development
    - Cons: Limited server-side functionality
    - Rationale: Meets requirements, keeps project focused

- Tailwind CSS Utility Classes
    - Pros: Fast development, consistent styling, small bundle size
    - Cons: Can be verbose, requires learning Tailwind
    - Rationale: Industry standard, excellent for rapid development

- No State Management Library (Redux/Zustand)
    - Pros: Simpler codebase, less boilerplate, easier to understand
    - Cons: Can become complex with more features
    - Rationale: Current features don't require complex state management

# Testing

While tests are not included in this implementation, the codebase is structured to easily add:
- Unit tests with Jest/React Testing Library
- Integration tests for API calls
- E2E tests with Playwright/Cypress

# Environment Variables

No environment variables required for this project. All API endpoints are public.

# License

This project is created for educational/assignment purposes.

# Author

Created as part of a frontend technical assignment.