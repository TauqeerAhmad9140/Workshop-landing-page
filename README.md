# AI & Robotics Summer Workshop — Landing Page

A responsive workshop landing page (in the style of Kidrove) built with **React + TypeScript + Tailwind CSS**, backed by a simple **Express.js API** for enquiry submissions.

**Workshop:** AI & Robotics Summer Workshop · Ages 8–14 · 4 Weeks · Online · ₹2,999 · Starts 15 July 2026

---

## Project Structure

```
kidrove-workshop/
├── frontend/   React + TypeScript + Tailwind CSS (Vite)
└── backend/    Express.js API (MongoDB optional)
```

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Vite, lucide-react (icons)
- **Backend:** Node.js, Express 5, Mongoose (optional persistence), CORS, dotenv

## Features

- Hero section with title, description and a sticky "Enroll Now" CTA that scrolls to the form
- Workshop details cards (age group, duration, mode, fee, start date)
- 6 learning outcomes
- 5-item FAQ accordion
- Registration form (name, email, phone) with **client-side validation, loading state, and success/error feedback**
- `POST /api/enquiry` endpoint with **server-side validation** and optional MongoDB persistence
- Fully responsive, mobile-first layout

---

## Getting Started

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # optional: add MONGO_URI to persist enquiries
npm run dev             # starts on http://localhost:5000
```

The API works fully even without `MONGO_URI` — submissions are validated and acknowledged; they're just logged instead of saved.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev              # starts on http://localhost:5173
```

The Vite dev server proxies `/api/*` requests to `http://localhost:5000`, so the form works out of the box in local development. For a production deployment where the frontend and backend live on different domains, set `VITE_API_URL` (see `frontend/.env.example`).

### API Reference

**POST** `/api/enquiry`

```json
// Request body
{ "name": "Aarav Sharma", "email": "aarav@example.com", "phone": "9876543210" }

// 201 Success
{ "success": true, "message": "Thanks Aarav! We've received your enquiry and will contact you shortly." }

// 400 Validation error
{ "success": false, "message": "Please fix the errors in the form.", "errors": { "phone": "Enter a valid 10-digit mobile number." } }
```

---

## Submission Note (Approach & Improvements)

**Approach:** I scoped the page around five sections — hero, details, outcomes, FAQ, registration — using a typed data file (`data/workshop.ts`) so content stays separate from presentation. The frontend is React + TypeScript with Tailwind v4 for fast, consistent styling, and a small component tree (Navbar, Hero, WorkshopDetails, LearningOutcomes, FAQ, RegistrationForm) keeps each concern isolated and easy to review. The backend follows a standard routes → middleware → controller structure: validation is a dedicated middleware so the controller only handles business logic, and MongoDB is wired in but optional, so the API still works end-to-end without a database configured. The form includes real client-side validation (name, email, 10-digit phone), a loading spinner during submission, and clear success/error states sourced from the API response.

**With more time, I would:** add automated tests (Jest/Supertest for the API, React Testing Library for the form), rate-limit the enquiry endpoint, store enquiries with a dashboard view for the Kidrove team, add a payment step after enrollment, and deploy the frontend to Vercel with the backend on Render, wired together via `VITE_API_URL`.
