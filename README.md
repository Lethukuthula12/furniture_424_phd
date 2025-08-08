## Backend (API) quickstart

If Docker isn’t available, you can run the API with SQLite:

- Copy backend/.env.example to backend/.env (already done by scripts here)
- In one terminal:

```
cd backend
npm install
npm run prisma:generate:sqlite
npm run prisma:migrate:sqlite
npm run seed:sqlite
npm run dev:sqlite
```

The server listens on http://localhost:4000 and Vite proxies /api/* to it.

To test from PowerShell:

```
Invoke-RestMethod -UseBasicParsing http://localhost:4000/api/health
```

# Luxury Living - Furniture E-Commerce Website

A modern, responsive e-commerce website built with React and Vite for selling premium furniture. The site features a clean design with Tailwind CSS and includes interactive components for an engaging user experience.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI/UX**: Clean, professional design using Tailwind CSS
- **Interactive Components**: Shopping cart, wishlist, search functionality
- **Product Showcase**: Featured products with ratings and reviews
- **Category Navigation**: Easy browsing by furniture categories
- **Contact Forms**: Newsletter signup and contact form functionality
- **Fast Performance**: Built with Vite for optimal loading speeds

## Components Structure

The project is organized with reusable components:

- **Header**: Navigation with search and cart functionality
- **HeroSection**: Eye-catching banner with call-to-action
- **FeaturedCategories**: Browse furniture by category
- **FeaturedProducts**: Showcase products with add-to-cart functionality
- **Collections**: Highlight different furniture collections
- **Testimonials**: Customer reviews and ratings
- **About**: Company story and information
- **Newsletter**: Email subscription component
- **Contact**: Contact information and form
- **Footer**: Site links and social media
- **CartSidebar**: Shopping cart with item management

## Tech Stack

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **Font Awesome**: Icon library
- **Modern JavaScript**: ES6+ features

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx
│   ├── HeroSection.jsx
│   ├── FeaturedCategories.jsx
│   ├── FeaturedProducts.jsx
│   ├── Collections.jsx
│   ├── Testimonials.jsx
│   ├── About.jsx
│   ├── Newsletter.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── CartSidebar.jsx
│   └── index.js        # Component exports
├── styles/             # Global styles
│   └── global.css
└── App.jsx            # Main application component
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Customization

The website is designed to be easily customizable:

- **Colors**: Update the color scheme in `tailwind.config.js`
- **Content**: Modify product data, images, and text in component files
- **Styling**: Add custom styles in `src/styles/global.css`
- **Components**: Add new components in the `src/components` folder

## License

This project is created for demonstration purposes.+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
