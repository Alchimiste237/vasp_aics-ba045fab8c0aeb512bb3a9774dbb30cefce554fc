# TODO: Add Admin Registration and Authentication

## Completed
- [x] Analyze existing code and plan implementation
- [x] Get user approval for plan
- [x] Update package.json with required dependencies (mongoose, bcryptjs, jsonwebtoken, react-hot-toast)
- [x] Create src/lib/mongodb.ts for MongoDB connection
- [x] Create src/models/User.ts for Student and Investor schemas
- [x] Create src/app/api/auth/register/route.ts for registration API
- [x] Create src/app/api/auth/login/route.ts for login API
- [x] Update src/app/page.tsx to integrate API calls
- [x] Update src/components/Navigation.tsx to remove placeholders
- [x] Install dependencies

## In Progress
- [x] Update User models to include Admin schema
- [x] Create script to register admin account
- [x] Update login API to handle admin authentication
- [ ] Update frontend to allow admin login via existing forms
- [ ] Test admin registration and login

## Pending
- [ ] Test API endpoints and frontend integration for all roles
- [ ] Add error handling and validation
- [ ] Set up environment variables for JWT secret
