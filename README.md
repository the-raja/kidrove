# Kidrove AI & Robotics Summer Workshop

A production-grade, responsive workshop landing page inspired by the Kidrove design system, complete with a Node.js/Express.js backend for managing and storing registration enquiries.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Form Management**: React Hook Form
- **Validation**: Zod (using `@hookform/resolvers/zod`)
- **HTTP Client**: Axios
- **Effects**: canvas-confetti

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Validation**: Zod
- **Database ORM**: Mongoose
- **Database**: MongoDB (Atlas cloud cluster or local database)

---

## 📁 Workspace Folder Structure

```
root/
├── frontend/                 # Next.js 15 frontend application
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx      # Main landing page layout
│   │   │   ├── layout.tsx    # Root layout & Outfit font setup
│   │   │   └── globals.css   # Custom CSS & Tailwind configuration
│   │   └── components/
│   │       └── sections/     # Modular website sections
│   │           ├── Navbar.tsx
│   │           ├── Hero.tsx
│   │           ├── LimitedSeats.tsx
│   │           ├── WhyChoose.tsx
│   │           ├── WorkshopDetails.tsx
│   │           ├── LearningOutcomes.tsx
│   │           ├── CurriculumTimeline.tsx
│   │           ├── ProjectsShowcase.tsx
│   │           ├── Testimonials.tsx
│   │           ├── FAQ.tsx
│   │           ├── RegistrationForm.tsx
│   │           ├── RobotAssistant.tsx
│   │           └── Footer.tsx
├── backend/                  # Express.js API server
│   ├── src/
│   │   ├── config/
│   │   │   └── db.ts         # MongoDB Mongoose connector
│   │   ├── controllers/
│   │   │   └── enquiry.controller.ts
│   │   ├── middleware/
│   │   │   └── error.ts      # Global Express error handler
│   │   ├── models/
│   │   │   └── Enquiry.ts    # Mongoose data schema
│   │   ├── routes/
│   │   │   └── enquiry.routes.ts
│   │   ├── validators/
│   │   │   └── enquiry.validator.ts # Zod request validation
│   │   └── server.ts         # Server entry point
│   ├── tsconfig.json
│   └── package.json
└── README.md                 # Project README documentation
```

---

## ⚙️ Environment Configuration

### Frontend (`frontend/.env`)
Optional in development. Creates the hook configuration for linking to your deployed API:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/enquiry
```

### Backend (`backend/.env`)
Required to boot the server and MongoDB connector:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/kidrove_workshop
NODE_ENV=development
```

---

## 🚀 Installation & Local Running Guide

Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) and [MongoDB](https://www.mongodb.com/) running locally (or have a MongoDB Atlas connection URI).

### 1. Clone the Project
```bash
git clone <repository_link>
cd <repository_folder>
```

### 2. Startup Backend API
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up the `.env` file (adjust `MONGODB_URI` if using MongoDB Atlas).
4. Run in development mode:
   ```bash
   npm run dev
   ```
   *The backend will boot on port 5000 (http://localhost:5000).*

### 3. Startup Frontend Web App
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   *Open [http://localhost:3000](http://localhost:3000) in your browser.*

---

## 📡 API Documentation

### Register Workshop Enquiry

- **Endpoint**: `POST /api/enquiry`
- **Content-Type**: `application/json`
- **Request Body**:
  ```json
  {
    "name": "Jane Doe",
    "email": "janedoe@example.com",
    "phone": "9876543210"
  }
  ```

#### Validation Specifications
- `name`: Must be a string of at least 3 characters.
- `email`: Must be a valid email format.
- `phone`: Must be a string of exactly 10 digits.

#### Responses

- **`200 OK` (Registration success)**:
  ```json
  {
    "success": true,
    "message": "Registration submitted successfully"
  }
  ```

- **`400 Bad Request` (Validation errors or missing data)**:
  ```json
  {
    "success": false,
    "message": "Validation failed",
    "errors": {
      "phone": ["Phone must be exactly 10 digits"]
    }
  }
  ```

- **`500 Internal Server Error` (Database issues or exceptions)**:
  ```json
  {
    "success": false,
    "message": "Internal server error details..."
  }
  ```

---

## 🎨 Interactive Animations Implemented
- **Hero Entrance**: Staggered scroll animations for headers, labels, and stats blocks via Framer Motion.
- **Floating Robot Vector**: Animated SVG elements (eyes blink, chest screen flashes, arms pivot, torso floats) via CSS keyframes.
- **Limited Seats Banner**: A dynamic Javascript timer recalculating milliseconds, refreshing state variables every second.
- **Card Elevators**: Sleek hover transitions raising cards, changing borders, and activating gradient shadows.
- **Timeline Roadmaps**: Smooth toggle sliding transitions managing expandable height and opacity states.
- **Auto Testimonial Slider**: Horizontal sliding transitions transitioning reviews using index timers.
- **Robot Assistant Dialogue**: State-managed messaging container displaying automated replies after clicking.
- **Multi-step Validation & Confetti**: Multi-step React state triggers Zod validator schema checks. If all check fields validate, the submit button enables, fires the Express API, and releases a multi-color canvas-confetti burst.
