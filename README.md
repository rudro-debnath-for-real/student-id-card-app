# Student ID Card Generator (UGV Template)

A full-stack web app to generate University of Global Village (UGV)-style student ID cards (front and back), preview in real-time, print, and export as PDF.

## Features

- React + Vite frontend
- Node.js + Express backend
- Student form fields:
  - Full name
  - Program/Department
  - Session
  - ID number
  - Date of birth
  - Blood group
  - Date of issue
  - Valid up to
- Photo upload
- Live front/back card preview
- Barcode generated from ID number
- Print front / back / both
- Download PDF (front + back)
- Optional save payload to backend

## Project Structure

- `frontend/` React app (UI, preview, barcode, print/PDF)
- `backend/` Express server (uploads + save API)

## Prerequisites

- Node.js 18+
- npm 9+

## Setup

1. Install dependencies from project root:

```bash
npm install
```

2. Configure backend environment:

```bash
cp backend/.env.example backend/.env
```

3. Start both frontend and backend:

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API Endpoints

- `GET /api/health` - health check
- `POST /api/upload` - upload student photo (form-data key: `photo`)
- `POST /api/cards` - save student card JSON payload

## Replacing Placeholder Assets

Current UI includes styled placeholders for:

- University logo
- Back-side black banner area
- Signature image area

To customize:

1. Add your image files under `frontend/src/assets/`
2. Replace placeholder elements in:
   - `frontend/src/components/IdCardFront.jsx`
   - `frontend/src/components/IdCardBack.jsx`

## Notes

- Uploaded photos are stored in `backend/uploads/`.
- Saved card records are appended in `backend/data/cards.json`.
- The template is made to closely match your provided image references while remaining web-printable.
