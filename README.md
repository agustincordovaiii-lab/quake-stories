# Quake Stories

A narrative-driven single-page application (SPA) built with **Laravel**, **React**, **Inertia.js**, and **PostgreSQL** that fetches public earthquake data and pairs it with authenticated user-generated **Felt Reports** (full CRUD).

## Tech Stack
- **Backend:** Laravel, Laravel Fortify (Auth/2FA), PostgreSQL
- **Frontend:** React, Inertia.js, TypeScript, Tailwind CSS, shadcn/ui
- **Visualizations:** Custom chart (`quake-chart.tsx`) and map (`quake-map.tsx`) components

## Features
- Public earthquake API integration with Laravel HTTP Client, caching, and fallback handling
- Narrative-driven sections with guided context, maps, and charts
- User authentication (Register, Login, Logout, Profile & Security settings, 2FA/Passkeys)
- Authenticated CRUD for personal **Felt Reports** (users can only edit/delete their own records)

## Local Setup Instructions

1. **Clone the repository**
   ```bash
   git clone [https://github.com/agustincordovaiii-lab/quake-stories.git](https://github.com/agustincordovaiii-lab/quake-stories.git)
   cd quake-stories
