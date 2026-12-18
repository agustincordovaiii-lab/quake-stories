# Quake Stories

A narrative-driven single-page application (SPA) built with **Laravel**, **React**, **Inertia.js**, and **PostgreSQL** that fetches public earthquake data and pairs it with authenticated user-generated **Felt Reports** (full CRUD).

## Tech Stack
- **Backend:** Laravel, Laravel Fortify (Authentication, 2FA, Passkeys), PostgreSQL
- **Frontend:** React, Inertia.js, TypeScript, Tailwind CSS, shadcn/ui
- **Visualizations:** Custom chart (`quake-chart.tsx`) and interactive map (`quake-map.tsx`) components

## Features
- Public earthquake API integration using Laravel's HTTP Client with caching and fallback handling
- Narrative-driven sections with guided context, maps, and charts
- User authentication (Register, Login, Logout, Profile & Security settings, 2FA/Passkeys)
- Authenticated CRUD for personal **Felt Reports** (users can only edit/delete their own records)
- Seamless SPA navigation via Inertia.js without full page reloads

## Local Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/agustincordovaiii-lab/quake-stories.git
   cd quake-stories
   ```

2. **Install PHP and Node dependencies**
   ```bash
   composer install
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   Update `.env` with your **PostgreSQL** credentials:
   ```env
   DB_CONNECTION=pgsql
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_DATABASE=quake_stories
   DB_USERNAME=postgres
   DB_PASSWORD=your_password
   ```

4. **Run database migrations and seeders**
   ```bash
   php artisan migrate --seed
   ```

5. **Start the development servers**
   ```bash
   npm run dev
   php artisan serve
   ```
   Open `http://127.0.0.1:8000` in your browser.

## Running Automated Tests
```bash
php artisan test
```

## API Caching & Fallback
- Earthquake data is fetched via Laravel's HTTP Client and cached for **[INSERT DURATION, e.g., 10 minutes]** to reduce external API latency and avoid rate limits.
- When the external API is unavailable or fails, the application falls back to **[cached/seeded backup data — update to match your exact implementation]**.

## Team & Roles
- **Agustin Cordova** — Project Lead / QA Lead & Technical Lead (Backend)
- **Angelo Cebes Biñas** — Technical Lead (Frontend)
- **John Paul Cabas** — Documentation & Styling Lead (and QA Support)

## Disclosure
Built with the official Laravel React Starter Kit (Inertia.js, TypeScript, Tailwind CSS, shadcn/ui, Laravel Fortify). AI tools were used for boilerplate assistance, documentation structuring, and test-case drafting.
