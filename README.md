# Appointment Booking Chatbot (Frontend)

A web-based chatbot UI for browsing services and booking appointments.  
This repository contains the **frontend** (chat widget + pages). The frontend connects to a separate **backend API** (Express/MongoDB).

## Live Demo
- Frontend (Vercel): https://chatbot-appointment-booking-system.vercel.app/

---

## Features
- Chatbot-style UI for appointment flow
- Fetches services from backend API
- Appointment booking form/steps (based on your backend routes)
- Embed mode (`?embed=1`) to open directly inside an iframe widget
- Mobile responsive layout

---

## Tech Stack
- React (Vite)
- Fetch/Axios for API requests (depending on your implementation)
- Deployed on Vercel

---

## Prerequisites
- Node.js 18+ (recommended)
- A running backend API (local or deployed)
  - Example local: `http://localhost:5000`
  - Example deployed: `https://your-backend-domain.com`

---

## Getting Started (Local Development)

### 1) Install dependencies
```bash
npm install
