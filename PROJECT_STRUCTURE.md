# AzureRoutes Travel - Project Structure & Documentation

## 📁 Complete File Structure

```
tour/
│
├── 📄 README.md                          # Project documentation
├── 📄 .gitignore                         # Git ignore rules
│
├── 📂 server/                            # Express.js Backend
│   ├── 📄 package.json                   # Backend dependencies
│   ├── 📄 app.js                         # Main Express server
│   ├── 📄 .env.example                   # Environment variables template
│   ├── 📄 .eslintrc.json                 # Linting configuration
│   │
│   ├── 📂 models/                        # MongoDB Schemas
│   │   ├── 📄 Booking.js                 # Booking schema & validation
│   │   ├── 📄 Contact.js                 # Contact inquiry schema
│   │   ├── 📄 Package.js                 # Tour package schema
│   │   └── 📄 Admin.js                   # Admin user schema with password hashing
│   │
│   ├── 📂 routes/                        # API Endpoints
│   │   ├── 📄 bookings.js                # POST/GET/PATCH/DELETE /api/bookings
│   │   ├── 📄 contact.js                 # POST/GET/PATCH /api/contact
│   │   ├── 📄 auth.js                    # POST /api/auth/login, logout, me
│   │   └── 📄 packages.js                # GET/POST/PUT/DELETE /api/packages
│   │
│   ├── 📂 controllers/                   # Business Logic
│   │   ├── 📄 bookingController.js       # Booking CRUD operations
│   │   ├── 📄 contactController.js       # Contact form handling
│   │   ├── 📄 authController.js          # Admin authentication
│   │   └── 📄 packageController.js       # Package management
│   │
│   ├── 📂 middleware/                    # Express Middleware
│   │   ├── 📄 auth.js                    # JWT verification, token generation
│   │   └── 📄 errorHandler.js            # Global error handling
│   │
│   ├── 📂 utils/                         # Utility Functions
│   │   └── 📄 email.js                   # Nodemailer email templates
│   │
│   └── 📂 scripts/                       # Database Scripts
│       └── 📄 seed.js                    # Initialize DB with default admin & packages
│
├── 📂 client/                            # React Frontend
│   ├── 📄 package.json                   # Frontend dependencies
│   ├── 📄 index.html                     # HTML entry point
│   ├── 📄 vite.config.js                 # Vite configuration
│   ├── 📄 tailwind.config.js             # TailwindCSS settings
│   ├── 📄 postcss.config.js              # PostCSS plugins
│   ├── 📄 .eslintrc.json                 # React linting rules
│   ├── 📄 .env.example                   # Frontend env variables
│   │
│   └── 📂 src/
│       ├── 📄 main.jsx                   # React entry point
│       ├── 📄 App.jsx                    # Main App with routing
│       ├── 📄 index.css                  # Global styles + Tailwind
│       │
│       ├── 📂 pages/                     # Route Pages
│       │   ├── 📄 HomePage.jsx           # Landing page with hero & services
│       │   ├── 📄 FlightsPage.jsx        # International flights listing
│       │   ├── 📄 ToursPage.jsx          # Tours with category filtering
│       │   ├── 📄 VisasPage.jsx          # Visa services with tabbed interface
│       │   ├── 📄 ServicesPage.jsx       # Business & real estate services
│       │   ├── 📄 ContactPage.jsx        # Booking form & contact info
│       │   ├── 📄 AboutPage.jsx          # Company information
│       │   ├── 📄 AdminLoginPage.jsx     # Admin authentication
│       │   ├── 📄 AdminDashboardPage.jsx # Admin overview dashboard
│       │   ├── 📄 AdminBookingsPage.jsx  # Manage booking requests
│       │   ├── 📄 AdminInquiriesPage.jsx # Manage contact inquiries
│       │   └── 📄 NotFoundPage.jsx       # 404 page
│       │
│       ├── 📂 components/                # Reusable React Components
│       │   ├── 📄 Navbar.jsx             # Sticky navigation with mobile menu
│       │   ├── 📄 Footer.jsx             # Footer with links & contact
│       │   ├── 📄 HeroSection.jsx        # Landing hero with parallax
│       │   ├── 📄 ServicesGrid.jsx       # 6 service cards with icons
│       │   ├── 📄 ToursCarousel.jsx      # Featured tours grid
│       │   ├── 📄 StatsSection.jsx       # Animated counter stats
│       │   ├── 📄 TestimonialsSection.jsx # Slider with client reviews
│       │   └── 📄 WhatsAppButton.jsx     # Fixed floating chat button
│       │
│       ├── 📂 services/                  # API Communication
│       │   └── 📄 api.js                 # Axios instance with interceptors
│       │
│       ├── 📂 store/                     # State Management
│       │   └── 📄 authStore.js           # Zustand auth state
│       │
│       └── 📂 hooks/                     # Custom React Hooks
│           └── 📄 useAuth.js             # Auth hook wrapper
```

## 🔑 Key Files Explained

### Backend

**server/app.js**
- Express server initialization
- Middleware setup (security, rate limiting, CORS)
- Database connection
- Route mounting
- Error handling

**server/models/\***.js**
- Mongoose schemas with validation
- Pre-save hooks (password hashing)
- Custom methods (comparePassword)

**server/routes/\***.js**
- API endpoint definitions
- Express validator middleware
- Route handlers

**server/controllers/\***.js**
- Business logic
- Database operations
- Email sending triggers

**server/middleware/auth.js**
- JWT token generation
- Token verification
- Token refresh logic

**server/middleware/errorHandler.js**
- Global error catching
- Error formatting
- Stack trace control

**server/utils/email.js**
- Nodemailer configuration
- Email templates (HTML)
- Async sending with error handling

**server/scripts/seed.js**
- Database initialization
- Default admin creation
- Sample package data

### Frontend

**src/App.jsx**
- React Router setup
- Protected routes
- Layout components
- Lazy loading

**src/pages/\***.jsx**
- Page components
- SEO metadata (Helmet)
- Page-specific logic

**src/components/\***.jsx**
- Reusable UI components
- Framer Motion animations
- TailwindCSS styling

**src/services/api.js**
- Axios instance
- Request/response interceptors
- Token injection
- API endpoint definitions

**src/store/authStore.js**
- Zustand store
- User state
- Token management
- LocalStorage persistence

## 🚀 Setup Instructions

### Prerequisites
- Node.js 16+
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your configuration
npm run seed        # Initialize database
npm run dev         # Start development server (port 5000)
```

### Frontend Setup
```bash
cd client
npm install
cp .env.example .env
npm run dev         # Start dev server (port 5173)
```

## 📊 Database Schema

### Booking
```javascript
{
  fullName: String,
  email: String,
  phone: String,
  nationality: String,
  serviceType: String (enum),
  destination: String,
  travelDate: Date,
  travelers: Number,
  specialRequests: String,
  status: String (pending/confirmed/cancelled),
  createdAt: Date,
  updatedAt: Date
}
```

### Contact
```javascript
{
  name: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  isRead: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Package
```javascript
{
  title: String,
  category: String (enum),
  destination: String,
  duration: String,
  priceFrom: Number,
  description: String,
  highlights: [String],
  includes: [String],
  images: [String],
  rating: Number,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Admin
```javascript
{
  username: String (unique),
  passwordHash: String (bcrypt hashed),
  email: String (unique),
  role: String (admin/manager),
  lastLogin: Date,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Security Features

✅ **helmet** - Sets secure HTTP headers  
✅ **cors** - Whitelist frontend origin  
✅ **express-rate-limit** - Prevent brute force  
✅ **express-validator** - Input validation  
✅ **mongo-sanitize** - NoSQL injection prevention  
✅ **xss-clean** - XSS attack prevention  
✅ **hpp** - Parameter pollution prevention  
✅ **bcryptjs** - Password hashing (12 rounds)  
✅ **JWT tokens** - Stateless authentication  
✅ **httpOnly cookies** - Token storage  
✅ **CORS config** - Restrict to frontend origin  

## 🎨 Design System

### Colors
- **Navy**: #0B1426 (primary background)
- **Gold**: #C9A84C (accent, CTAs)
- **Ivory**: #F5F0E8 (text)
- **Emerald**: #1A6B4A (secondary accent)

### Typography
- **Display**: Cormorant Garamond (headings)
- **Body**: DM Sans (content)

### Components
- Glass morphism navbar
- Parallax hero sections
- Animated counters
- Hover lift effects
- Shimmer animations
- Smooth scroll transitions

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔗 API Routes

### Public
```
POST   /api/bookings          - Submit booking
POST   /api/contact           - Submit inquiry
GET    /api/packages          - Get tours (paginated)
GET    /api/packages/:id      - Get tour details
GET    /api/health            - Health check
```

### Protected (Admin)
```
POST   /api/auth/login        - Admin login
POST   /api/auth/logout       - Clear auth
GET    /api/auth/me           - Current admin
POST   /api/auth/change-password - Change password

GET    /api/bookings          - Get all bookings
PATCH  /api/bookings/:id      - Update booking status
DELETE /api/bookings/:id      - Delete booking

GET    /api/contact           - Get inquiries
PATCH  /api/contact/:id/read  - Mark as read
DELETE /api/contact/:id       - Delete inquiry

POST   /api/packages          - Create package
PUT    /api/packages/:id      - Update package
DELETE /api/packages/:id      - Delete package
```

## 📧 Email Templates

- **Booking Confirmation** - Sent to client after booking submission
- **Admin Notification** - Alerts admin of new bookings
- **Contact Confirmation** - Confirms receipt of inquiry

## 🎯 Features Checklist

✅ Luxury design theme (dark navy + gold)  
✅ Fully responsive (mobile-first)  
✅ React + Vite + TailwindCSS frontend  
✅ Express.js + MongoDB backend  
✅ JWT authentication with httpOnly cookies  
✅ Protected admin dashboard  
✅ Complete CRUD for packages  
✅ Booking form with validation  
✅ Contact form with email notifications  
✅ Admin booking management  
✅ Admin inquiry management  
✅ Email notifications  
✅ Rate limiting & security middleware  
✅ Input validation & sanitization  
✅ SEO optimization (React Helmet)  
✅ Loading skeletons  
✅ Toast notifications  
✅ Framer Motion animations  
✅ React Query for data fetching  
✅ Zustand for state management  
✅ Lazy loading routes  
✅ 404 page  
✅ WhatsApp floating button  
✅ Database seeding script  

## 🚀 Production Checklist

- [ ] Update .env with production values
- [ ] Change default admin password
- [ ] Configure MongoDB Atlas production DB
- [ ] Setup email service (Gmail app password)
- [ ] Enable HTTPS
- [ ] Setup domain & DNS
- [ ] Build frontend: `npm run build`
- [ ] Deploy backend & frontend
- [ ] Setup monitoring & logging
- [ ] Configure backups

## 📞 Support

For questions or issues:
- Email: info@azureroutes.com
- WhatsApp: +994 50 123 4567

---

**Created**: 2026  
**Last Updated**: May 30, 2026  
**Version**: 1.0.0
