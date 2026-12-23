# Moghals Rest Homes

A responsive guest house website with an online booking enquiry system and a secure admin dashboard, built using the MERN stack.

## Project Overview

Moghals Rest Homes is a guest house located in Markapur, Andhra Pradesh. This website allows visitors to explore the accommodation, view facilities, find the location, and submit booking enquiries online.

The admin dashboard allows the administrator to manage booking enquiries and update their status.

## Features

### Public Website
- Responsive homepage with a warm, welcoming design.
- Accommodation details for two suites.
- Room photographs and available facilities.
- Google Maps location integration.
- Google Maps directions link.
- Booking enquiry form.
- Form validation and success/error messages.

### Admin Dashboard
- Secure admin login using JWT authentication.
- View booking enquiries.
- Dashboard summary showing total, pending, and confirmed enquiries.
- Search bookings by guest name or phone number.
- Filter bookings by status.
- Confirm or reject booking enquiries.
- View booking submission dates.
- Logout functionality.
- Automatic logout when an invalid or expired authentication token is detected.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

**Tools**
- Visual Studio Code
- Git and GitHub
- Code0 VS Code Extension

## Project Structure

```text
moghals-rest-homes/
├── public/
│   └── images/
├── server/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
├── src/
│   ├── components/
│   ├── config/
│   │   └── api.js
│   ├── App.jsx
│   └── App.css
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd moghals-rest-homes
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure frontend environment

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:5000
```

### 4. Install backend dependencies

```bash
cd server
npm install
```

### 5. Configure backend environment

Create `server/.env` with the required configuration:

```env
PORT=5000
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
ADMIN_USERNAME=YOUR_ADMIN_USERNAME
ADMIN_PASSWORD_HASH=YOUR_BCRYPT_PASSWORD_HASH
JWT_SECRET=YOUR_SECRET_KEY
```

Keep environment files and credentials private. Do not commit them to GitHub.

### 6. Run the backend

From the server directory:

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

### 7. Run the frontend

Open a second terminal in the project root:

```bash
npm run dev
```

The frontend runs on:

`http://localhost:5173`

## Admin Dashboard

Open the following URL to access the admin login:

`http://localhost:5173/?admin=true`

Log in using the administrator credentials configured in the backend environment.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings` | Submit a booking enquiry |
| GET | `/api/bookings` | Retrieve booking enquiries (protected) |
| PATCH | `/api/bookings/:id/status` | Update booking status (protected) |
| POST | `/api/auth/login` | Admin authentication |

## Code0 AI-Assisted Development

Code0 was used during development to review the codebase, identify potential improvements, and support code quality.

Five review activities were performed:

1. Booking routes review – authentication, API endpoints, and input validation.
2. Booking model review – schema structure, field validation, and data consistency.
3. Booking form review – form state, validation, API requests, and user experience.
4. Admin dashboard review – authentication, booking management, search, and filtering.
5. Overall project review – project structure, API configuration, security, and maintainability.

### Improvements Implemented Based on Code0 Suggestions

**1. Centralized API Configuration**

- Created `src/config/api.js` to centralize the backend API base URL.
- Added a frontend `.env` file with `VITE_API_URL`.
- Updated `BookingForm.jsx`, `AdminLogin.jsx`, and `AdminDashboard.jsx` to use the centralized configuration.
- Tested the booking form, admin login, and booking status updates.

**2. JWT Authentication Error Handling**

- Improved the admin dashboard's booking-fetch error handling.
- Added handling for HTTP 401 Unauthorized responses.
- Invalid authentication tokens are removed from session storage.
- The admin page reloads and displays the login screen.
- Tested the behaviour using an invalid token.

Code0 was used for code reviews and recommendations. The improvements were implemented and tested separately.

## Screenshots

### Homepage
![Moghals Rest Homes Homepage](screenshots/homepage.png)

### Booking Enquiry Form
![Booking Enquiry Form](screenshots/enquiryform.png)

### Admin Dashboard
![Admin Dashboard](screenshots/adminpanel.png)

### Booking Status Management
![Admin Booking Status](screenshots/adminbookingstatus.png)

## Testing

The following functionality was manually tested:

- Homepage and responsive layouts.
- Booking enquiry submission.
- Booking data storage and retrieval.
- Admin login with valid and invalid credentials.
- Protected admin booking access.
- Booking confirmation and rejection.
- Search and status filtering.
- Admin logout.
- Invalid JWT token handling.
- Frontend and backend API connectivity.

## Future Improvements

- Add automated frontend and backend tests.
- Improve form validation and accessibility.
- Introduce cleaner route-based navigation.
- Add more comprehensive error handling.

## Author

**Mogal Nausheen Begum**

GitHub: https://github.com/MogalNausheen
