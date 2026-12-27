### Technology Stack

- React (Frontend)
- Node.js	(Backend runtime)
- Express.js	(API development)
- MongoDB Atlas	Database
- Mongoose	(Database modelling)
- bcrypt	(Password hashing)
- JWT	Authentication
- Nodemailer	(Sending emails)
- crypto	(Generating secure random tokens)
- Cookie-parser	(Reading authentication cookies)
- dotenv	(Environment variables)

### Authentication flow
- User registration
1. Receive name, email and password.
2. Hash the password using bcrypt.
3. Generate an email verification token.
4. Save the user with isAccountVerified: false.
5. Send verification link to the email.

- Email verification
1. User clicks verification link.
2. Validate token and expiry.
3. Set isAccountVerified: true.
4. Clear verification token fields.
5. If verification link expired ask for resend

- Login
1. Find user using registered email.
2. Compare password using bcrypt.
3. Check whether email is verified and account is active.
4. Generate JWT access token.

- Forgot password
1. User enters registered email.
2. Generate a 6 digit OTP.
3. Store its hash and expiration time.
4. Send OTP through email.
5. Validate OTP, update hashed password and clear reset fields.

- Get user profile
Retrieve authenticated user information.

- Logout
Clear authentication cookies and handle token invalidation if required.