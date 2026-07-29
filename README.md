# Integral Infogen Technologies Pvt. Ltd. (IITPL) — Corporate Website

## Project Overview

This project is the official corporate website for **Integral Infogen Technologies Pvt. Ltd. (IITPL)**, an enterprise software company founded in 1995 that specializes in ERP, CRM, DMS, SCM, and Executive Dashboard solutions for manufacturing, automotive, pharmaceutical, trading, education, and project-based industries. The website is built as a full-stack web application, combining a modern **React.js** frontend with an **Express.js + MongoDB** backend, and is designed to showcase the company's products, services, industry expertise, and client base while also enabling visitors to get in touch through a contact form.

## Purpose of the Project

The primary goal of this website is to serve as a digital storefront and lead-generation platform for IITPL. It presents the company's history, mission, and technical strengths to potential clients, highlights its flagship product suite (ERP, CRM, DMS, SCM, and Dashboard), details the range of services offered (SaaS, IT facilities management, payroll processing, custom development, and Oracle E-Business Suite consulting), and demonstrates domain expertise across multiple industries. It also allows prospective customers to request a product demo or reach out directly via a contact form that is stored in a backend database for follow-up by the sales team.

## Frontend Architecture

The frontend is built using **React** with **react-router-dom** for client-side routing, giving the site a single-page application (SPA) feel while supporting distinct URLs for each section. Key components include a responsive **Navbar** with scroll-aware styling, animated dropdown menus for Products, Services, and Industries, and a mobile-friendly hamburger menu; a **Footer** containing company contact details, quick links, and links to products and services; a **HomePage** featuring a rotating hero slider, animated statistics, a scrolling ticker of company achievements, an "About" snippet, product cards, a 3×2 industries grid, a "Why Us" feature section, and a marquee-style client logo showcase; an **AboutPage** describing the company's founding story, mission statement, strength areas, key statistics, and client logos; a **ProductPage** that dynamically renders details for each product (ERP, CRM, DMS, SCM, Dashboard) based on the URL parameter, including a custom SVG "orbit" diagram for ERP modules and a comparison table for DMS advantages; a **ServicesPage** and **IndustriesPage** that similarly render dynamic content based on the selected service or industry; and a demo/contact flow that lets users request more information.

## Backend Architecture

The backend is a lightweight **Node.js/Express.js** REST API connected to a **MongoDB** database (via Mongoose) to persist contact form submissions. The `server.js` file initializes the Express application, configures CORS to allow requests from the React frontend (running on `http://localhost:3000`), connects to MongoDB using a configurable `MONGO_URI` environment variable, and mounts the contact-related routes under the `/api` path. The `contactRoutes.js` file defines two endpoints: a `POST /api/contact` route that validates and saves a new contact submission (capturing name, company name, email, phone number, and message) into the database, and a `GET /api/contacts` route that retrieves all stored submissions sorted by creation date, intended for administrative review of incoming leads.

## Key Features

- Fully responsive, multi-page corporate website with smooth client-side navigation.
- Dynamic product, service, and industry pages driven by shared data objects and URL parameters, minimizing code duplication.
- Animated hero carousel, statistics counters, and a scrolling achievements ticker on the homepage.
- Interactive dropdown navigation with mobile hamburger menu support.
- Client logo showcase using both grid and marquee layouts.
- Contact form integrated with a MongoDB-backed API for lead capture.
- Clean separation of concerns between frontend (React) and backend (Express/MongoDB), enabling independent deployment and scaling.

## Technology Stack

**Frontend:** React.js, React Router DOM, CSS (custom classes with CSS variables for theming)
**Backend:** Node.js, Express.js, Mongoose (MongoDB ODM)
**Database:** MongoDB
**Other:** CORS middleware, dotenv for environment configuration

## Project Structure (Simplified)

```
project-root/
├── client/                     # React frontend
│   ├── src/
│   │   ├── Assets/             # Images, logos, icons
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   └── pages/
│   │       ├── HomePage.jsx
│   │       ├── AboutPage.jsx
│   │       ├── ProductPage.jsx
│   │       ├── ServicesPage.jsx
│   │       └── IndustriesPage.jsx
│
└── server/                     # Express backend
    ├── models/
    │   └── Contact.js
    ├── routes/
    │   └── contactRoutes.js
    └── server.js
```

## Installation & Setup

1. Clone the repository and navigate into the project folder.
2. **Backend setup:**
   - Navigate to the `server` directory.
   - Run `npm install` to install dependencies (Express, Mongoose, CORS, dotenv).
   - Create a `.env` file with `MONGO_URI` and `PORT` values.
   - Start the server with `node server.js` (the API will run on `http://localhost:5000` by default).
3. **Frontend setup:**
   - Navigate to the `client` directory.
   - Run `npm install` to install dependencies (React, React Router DOM).
   - Start the development server with `npm start` (the app will run on `http://localhost:3000`).
4. Ensure both frontend and backend are running simultaneously for the contact form to work end-to-end.

## Company Information

**Integral Infogen Technologies Pvt. Ltd.**
308, 3rd Floor, Ansal Chamber-II, 6 Bhikaji Cama Place, New Delhi – 110066
Phone: +91-11-26707268, 26707269
Email: info@iitpl.com

## License

This project is proprietary to Integral Infogen Technologies Pvt. Ltd. and is intended for internal and client-facing use only.
