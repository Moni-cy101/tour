# AzureRoutes Travel - Full-Stack Tour & Travel Agency Website

Luxury travel agency website connecting Pakistan, India, Gulf countries, and Europe with Azerbaijan.

## Quick Start

### Prerequisites
- Node.js 16+
- MongoDB running locally or connection string
- Git

### Installation & Setup

#### 1. Clone and Install Backend
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your configuration
```

#### 2. Install & Setup MongoDB
- Download MongoDB Community Edition
- Or use MongoDB Atlas cloud service
- Update MONGO_URI in .env

#### 3. Seed Database
```bash
npm run seed
```
This creates default admin account:
- **Username:** admin
- **Password:** admin@123

#### 4. Start Backend Server
```bash
npm run dev
```
Server runs on http://localhost:5000

#### 5. Install & Start Frontend
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
Frontend runs on http://localhost:5173

## Project Structure

```
tour/
├── server/                 # Express backend
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── controllers/        # Business logic
│   ├── middleware/         # Auth, validation
│   ├── utils/             # Email, helpers
│   ├── scripts/           # Seed script
│   └── app.js             # Main server
│
└── client/                # React frontend
    ├── src/
    │   ├── pages/         # Route pages
    │   ├── components/    # React components
    │   ├── services/      # API calls
    │   ├── store/         # Zustand state
    │   ├── hooks/         # Custom hooks
    │   ├── App.jsx        # Main app
    │   └── index.css      # Tailwind + custom styles
    └── vite.config.js
```

## Technologies

**Frontend:**
- React 18 + Vite
- TailwindCSS for styling
- Framer Motion for animations
- React Query for data fetching
- React Hook Form + Zod for forms
- React Router v6
- Zustand for state management

**Backend:**
- Express.js
- MongoDB with Mongoose
- JWT authentication
- Nodemailer for email
- Security: helmet, cors, rate-limit, sanitization

**Deployment Ready:**
- HTTPS support
- Environment variables
- Error handling
- Production logging

## Key Features

✅ **Luxury Design** — Dark navy, gold, emerald theme  
✅ **Responsive** — Mobile-first approach  
✅ **Admin Dashboard** — Manage bookings, inquiries, packages  
✅ **JWT Auth** — Secure admin access  
✅ **Email Notifications** — Auto confirmations  
✅ **Tour Packages** — Flight, tours, visa services  
✅ **Booking System** — Form validation, submiss...  
✅ **SEO** — React Helmet integration  
✅ **Security** — Rate limiting, input sanitization  

## API Endpoints

### Public
- `POST /api/bookings` — Submit booking
- `POST /api/contact` — Submit contact form
- `GET /api/packages` — Get tour packages
- `GET /api/health` — Health check

### Protected (Admin)
- `POST /api/auth/login` — Admin login
- `GET /api/bookings` — Get all bookings
- `PATCH /api/bookings/:id` — Update booking status
- `GET /api/contact` — Get contact inquiries

## Environment Variables

### Server (.env)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/azureroutes
JWT_SECRET=your_secret_key
JWT_REFRESH_SECRET=another_secret
CLIENT_URL=http://localhost:5173
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your@gmail.com
EMAIL_PASS=app_password
ADMIN_EMAIL=admin@azureroutes.com
NODE_ENV=development
```

### Client (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=AzureRoutes Travel
```

## Admin Credentials (After Seed)

- **Username:** admin
- **Password:** admin@123

⚠️ **Change immediately after first login!**

## Building for Production

### Backend
```bash
cd server
npm start
```

### Frontend
```bash
cd client
npm run build
npm run preview
```

## License

MIT - Free to use and modify

## Support

For issues or questions:
- Email: info@azureroutes.com
- WhatsApp: +994 50 123 4567
