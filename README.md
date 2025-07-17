# ScholarNestX - Frontend

A full-featured scholarship application platform built using React, Tailwind CSS, and Firebase Auth. ScholarNestX helps students discover, apply, and manage their scholarships efficiently while allowing moderators and admins to oversee and manage applications, reviews, and users.

🔗 **Live URL**: [https://scholarnestx.web.app](https://scholarnestx.web.app)

---

## 🚀 Key Features

- 🔐 **Authentication**: Email/password & Google login using Firebase.
- 🧠 **Role-based Dashboard**: User, Moderator, and Admin dashboards with protected routes.
- 🏫 **Scholarship Listings**: Filterable, searchable, and paginated scholarship list.
- 📄 **Application Management**: Apply with Stripe payment and monitor status updates.
- ✍️ **Review System**: Users can leave and manage reviews for scholarships.
- 📊 **Admin Analytics**: Admin dashboard includes charts and analytics.
- 🎯 **JWT Security**: API requests secured via JSON Web Tokens.
- 📦 **Form Validation**: With React Hook Form, including password constraints.

---

## 🧩 Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS + DaisyUI
- **Routing**: React Router DOM v7
- **State & Data Fetching**: React Query
- **UI Components**: React Icons, Swiper, Recharts
- **Forms & Validation**: React Hook Form
- **Notifications**: React Toastify, SweetAlert2
- **Payments**: Stripe (via @stripe/react-stripe-js)
- **Authentication**: Firebase Auth (Email & Google)
- **API Requests**: Axios

---

## 🔐 Environment Variables

Create a `.env` file in the root directory with the following:

```env
VITE_apiKey=YOUR_FIREBASE_API_KEY
VITE_authDomain=YOUR_FIREBASE_AUTH_DOMAIN
VITE_projectId=YOUR_FIREBASE_PROJECT_ID
VITE_storageBucket=YOUR_FIREBASE_STORAGE_BUCKET
VITE_messagingSenderId=YOUR_FIREBASE_SENDER_ID
VITE_appId=YOUR_FIREBASE_APP_ID

VITE_API_BASE_URL=https://your-backend-api-url.com
VITE_STRIPE_PUBLISHABLE_KEY=YOUR_STRIPE_PUBLISHABLE_KEY
```

## 📦 Installation & Development

```
npm install
npm run dev
```

## 🧪 Production Build

```
npm run build
```

## 👨‍💻 Author
Developed by Abu Hurayra Syam