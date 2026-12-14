# Project Documentation

## Application Overview

VIN Information Finder allows users to search for vehicle information and save vehicles for future reference.

## Frontend

- index.html: Homepage
- about.html: Project information
- lookup.html: Vehicle search and saved vehicles
- style.css: Website styling
- script.js: API requests and user interactions

## Backend

The Express server handles API requests, retrieves vehicle information from NHTSA, and communicates with Supabase.

## Database

Supabase stores saved vehicle information, including VIN, make, model, year, and other specifications.

## JavaScript Libraries

- SweetAlert2: Vehicle save confirmation messages.
- Chart.js: Displays saved vehicle statistics by make.

## Deployment

The application is hosted on Vercel and connected to GitHub.
