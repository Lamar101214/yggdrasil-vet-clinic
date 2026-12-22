Yggdrasil Veterinary Clinic

A modern, responsive web application for Yggdrasil Veterinary Clinic, built with Vite, React, and Supabase. Visitors can browse veterinary services for companion and exotic pets and request pay-at-clinic appointments online.

Live Site: https://yggdrasil-vet-clinic.vercel.app

Tech Stack

Frontend: React + Vite + Tailwind CSS

Backend & Database: Supabase

Hosting & CI/CD: Vercel (auto-deploys on push to main)

SEO: Google Search Console (sitemap.xml verified and indexed)

Features

Service Showcase: Clean, mobile-friendly landing page highlighting companion and exotic pet care services.

Pay-at-Clinic Appointment Booking: Interactive booking modal capturing owner details, mobile number, pet species, requested service, preferred date, and optional notes.

Automated Deployment: Connected to GitHub (Lamar101214/yggdrasil-vet-clinic) for seamless updates via Vercel.

Local Development

Clone the repository

git clone https://github.com/Lamar101214/yggdrasil-vet-clinic.git
cd yggdrasil-vet-clinic


Install dependencies

npm install


Set up environment variables
Create a .env file in the root directory and add your Supabase credentials:

VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key


Start the development server

npm run dev


Deployment & SEO

Vercel Environment Variables: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are configured in the Vercel project settings.

Google Search Console: Ownership is verified and public/sitemap.xml is submitted and active.

Roadmap / Upcoming Improvements

[ ] Split Owner Name into First Name and Last Name fields in the booking modal.

[ ] Add vercel.json SPA rewrites to support direct navigation to sub-routes (e.g., /admin).

[ ] Build a protected /admin dashboard using Supabase Auth and Row Level Security (RLS) to manage bookings.

[ ] Adjust mobile top padding on the hero section and align the 3-image collage grid on smaller screens.

[ ] Connect a custom domain (e.g., yggdrasilvet.com) via Cloudflare/Vercel when ready.

License

This project is maintained by the Yggdrasil Veterinary Clinic development team.
