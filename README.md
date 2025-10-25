# Kids Toy Store

## Purpose

Kids Toy Store is an interactive and responsive online toy store built with React and Tailwind CSS. This project allows users to explore toys, view popular brands, and manage their profile with real-time updates. The goal is to provide a smooth and engaging shopping experience for both kids and parents.

## Navbar

- The **Navbar** is visible on all pages for easy navigation.
- Highlights the **active route** the user is currently on.
- Shows **user photo** and **Login button** when the user is not logged in.
- When the user is logged in, the **Login button** changes to **Logout**, and the Navbar displays the user photo. Hovering over the photo shows the **user name**.
- Provides quick access to all main pages, including Home, My Profile, My Orders, and other private routes.
- Profile photo appears on the Navbar; hovering shows the **user name**.

## Project Overview

This project includes multiple pages and features for a complete user experience:

## **Home Page**

- **Swiper Slider** for showcasing featured products.
- Sections for **Popular Brands** and **All Brands**.
- Additional **Extra Section** for promotions or highlights.
- **Subscribe Section** for newsletter subscription.
- **Footer Section** with social media links (Facebook, Twitter, Instagram, YouTube) that redirect users to respective platforms.

## **Private Routes**

- Certain pages are **protected** and only accessible to authenticated users:
  - **View Details Page** – Users can view detailed information about specific products.
  - **My Profile Page** – Users can edit their profile, including **name** and **profile photo (photoURL)**, with **real-time updates**.
  - **My Orders Page** – Displays all orders made by the user.
- Users are redirected to the **Login Page** if they try to access these pages without authentication.

## **My Profile Page**

- Users can **edit their profile**, including **name** and **profile photo (photoURL)**.
- Clicking the **Save Change** button updates the user’s information **in real-time**.
- **Logout button** replaces login when user is authenticated.

## **Authentication**

- **Registration Page** for new users.
- **Login Page** with **Email/Password** and **Google Authentication** options.
- Password **show/hide toggle** and **Reset Password** option included for convenience.
- After login, users can access private routes and see their **profile photo** in the Navbar.

## **Footer**

- Includes social media icons: **Facebook, Twitter, Instagram, YouTube**.
- Clicking icons redirects users to respective platforms.

## Key Features

- **Navbar with active route highlighting and dynamic Login/Logout button**.
- Responsive design for mobile, tablet, and desktop.
- Interactive Swiper slider for featured products.
- Real-time profile updates (name and photo).
- User authentication with Email/Password and Google.
- Private routes for secure access to sensitive pages.
- Secure password handling with show/hide and reset options.
- Newsletter subscription form with smooth transitions.
- Social media links in footer for quick access.
- Clean and professional UI using Tailwind CSS.

## NPM Packages Used

- `react` - Core library for building UI components.
- `react-dom` - Rendering React components to the DOM.
- `react-router` - SPA routing and private routes.
- `tailwindcss` - Utility-first CSS framework for styling.
- `@tailwindcss/vite` - Tailwind plugin for Vite projects.
- `firebase` - Backend services including authentication and database.
- `sweetalert2` - Beautiful alerts for notifications.
- `swiper` - Modern slider component.
- `react-fast-marquee` - Smooth scrolling text and marquee.
- `react-icons` - Icon library.
- `react-spinners` - Loading spinners for React apps.
- `aos` - Animate On Scroll library for scroll-based animations in React.

## Installation

1. Clone the repository:
   -bash
   git clone https://github.com/programming-hero-web-course2/b12-a9-firesheild-faysalhasanmd
