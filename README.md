🔐 User Authentication System using JWT

A secure and responsive User Authentication System built using the MERN stack. This application provides user registration, login with email OTP verification, JWT-based authentication, profile management, password recovery, and login history tracking.

🚀 Project Overview

The User Authentication System is designed to provide secure user authentication and account management. It uses JSON Web Tokens (JWT) to authenticate users and bcrypt to securely hash passwords.

Users can register, verify their email, log in using OTP verification, manage their profiles, change passwords, and track their login activities.

✨ Features

1. User Registration

- Create a new user account.
- Validate user input.
- Secure password hashing using bcrypt.
- Email verification link.

2. User Login with OTP

- Login using email and password.
- Generate a 6-digit OTP.
- Send OTP through email using Nodemailer.
- OTP expires after 5 minutes.
- Verify OTP before granting access.

3. JWT Authentication

- Generate JWT access tokens.
- Secure protected routes.
- Authenticate users using middleware.
- Token expiration after 24 hours.

4. Profile Management

- View user profile.
- Update name and email.
- Upload profile picture.
- Store profile images using Cloudinary.

5. Password Management

- Change existing password.
- Forgot password functionality.
- Reset password using email link.
- Secure password hashing.

6. Login History

- Track user login activities.
- Store device information.
- Record IP address.
- Display login date and time.

🛠️ Technologies Used

Technology| Purpose
React.js| Frontend development
Vite| Frontend build tool
Node.js| Backend runtime
Express.js| Backend framework
MongoDB| Database
Mongoose| Database management
JWT| User authentication
bcryptjs| Password hashing
Nodemailer| Email notifications
Cloudinary| Profile image storage
Axios| API communication
React Router| Page navigation
CSS3| User interface styling

📂 Project Structure

User-Authentication-JWT/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── OTPVerification.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── ChangePassword.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── ResetPassword.jsx
│   │   │   └── LoginHistory.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── styles/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── server/
│   ├── controllers/
│   │   └── authController.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── LoginHistory.js
│   │
│   ├── routes/
│   │   └── authRoutes.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── upload.js
│   │
│   ├── utils/
│   │   └── sendEmail.js
│   │
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md

Note: Adjust the structure to match your actual project folders.

⚙️ Installation and Setup

Step 1: Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

Navigate into the project:

cd User-Authentication-JWT

Step 2: Install Backend Dependencies

cd server
npm install

Step 3: Configure Environment Variables

Create a ".env" file inside the server folder.

PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/jwtAuthDB

JWT_SECRET=your_secure_jwt_secret

CLIENT_URL=http://localhost:5173

EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_google_app_password

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

Important:

- Use a Google App Password for Gmail SMTP authentication.
- Enable 2-Step Verification in your Google account.
- Never upload your ".env" file to GitHub.
- Keep API keys and passwords confidential.

Step 4: Start the Backend Server

npm run dev

Backend URL:

http://localhost:5000

Step 5: Install Frontend Dependencies

Open another terminal:

cd client
npm install

Step 6: Start the Frontend

npm run dev

Frontend URL:

http://localhost:5173

🔗 API Endpoints

Base URL:

http://localhost:5000/api/auth

Public Routes

Method| Endpoint| Description
POST| /register| Register a new user
POST| /login| Login and generate OTP
POST| /verify-otp| Verify login OTP
POST| /resend-otp| Resend OTP
GET| /verify-email/:token| Verify email
POST| /forgot-password| Request password reset
POST| /reset-password/:token| Reset password

Protected Routes

Method| Endpoint| Description
GET| /profile| Get user profile
PUT| /profile| Update user profile
PUT| /change-password| Change password
GET| /login-history| Get login history
PUT| /upload-avatar| Upload profile image

Protected routes require a valid JWT token in the Authorization header.

Authorization: Bearer YOUR_JWT_TOKEN

🔄 Application Workflow

User Registration
       |
       v
Validate User Details
       |
       v
Hash Password using bcrypt
       |
       v
Save User in MongoDB
       |
       v
Email Verification
       |
       v
User Login
       |
       v
Validate Email and Password
       |
       v
Generate 6-Digit OTP
       |
       v
Send OTP through Email
       |
       v
Verify OTP
       |
       v
Generate JWT Token
       |
       v
Access Protected Dashboard

🔒 Security Implementation

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API routes.
- OTP-based login verification.
- OTP expiration mechanism.
- Secure password reset using hashed reset tokens.
- Environment variables for sensitive configuration.
- Email verification before login.

Production security note: Store OTPs securely (preferably hashed), apply rate limiting, and never return OTP values in API responses. Use HTTPS and secure token storage in production.

🧪 Testing

The application can be tested using:

- Browser for frontend functionality.
- Postman for backend API testing.
- MongoDB Compass for database verification.

Test the following workflows:

1. User registration.
2. Email verification.
3. Login with valid credentials.
4. OTP verification.
5. Invalid and expired OTP handling.
6. Protected dashboard access.
7. Profile update.
8. Password change.
9. Forgot and reset password.
10. Login history tracking.

🎯 Future Enhancements

- Google OAuth authentication.
- Two-factor authentication improvements.
- Role-based access control.
- Account lockout after repeated failed attempts.
- Refresh token implementation.
- Advanced login activity monitoring.
- Responsive UI improvements.

👩‍💻 Developer

Mahalakshmi R

B.Tech – Information Technology

Kingston Engineering College

Project: User Authentication System using JWT

Domain: Full Stack Web Development

📌 Conclusion

This project demonstrates the implementation of a secure authentication system using modern full-stack technologies. It provides practical experience in frontend development, backend API development, database integration, email communication, password security, and JWT-based authentication.

---

⭐ If you find this project useful, consider giving it a star on GitHub!
