# AzureRoutes Travel - Quick Start Guide ⚡

## 🎯 Get Running in 5 Minutes

### Step 1: Backend Setup (2 minutes)

```bash
# Open terminal in server folder
cd server

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Initialize database (creates admin account)
npm run seed

# Start server
npm run dev
```

✅ Server running at **http://localhost:5000**  
✅ API health check: **http://localhost:5000/api/health**

### Step 2: Frontend Setup (2 minutes)

```bash
# Open another terminal in client folder
cd client

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev
```

✅ Frontend running at **http://localhost:5173**  
✅ Open in browser immediately

### Step 3: Admin Login (1 minute)

1. Navigate to **http://localhost:5173/admin/login**
2. Enter credentials:
   - **Username**: admin
   - **Password**: admin@123
3. ⚠️ **Change these immediately** after first login!

## 🗂️ File Structure Quick Reference

```
tour/
├── server/        ← Express backend (Port 5000)
│   ├── app.js     ← Main server file
│   ├── models/    ← MongoDB schemas
│   ├── routes/    ← API endpoints
│   └── package.json
│
└── client/        ← React frontend (Port 5173)
    ├── src/
    │   ├── pages/       ← Route pages
    │   ├── components/  ← React components
    │   └── App.jsx      ← Main app
    └── package.json
```

## 📋 Environment Setup

### .env (Server)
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

### .env (Client)
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=AzureRoutes Travel
```

## 🔧 Common Commands

### Server Commands
```bash
cd server

npm run dev          # Start dev server with nodemon
npm run seed         # Initialize database
npm start            # Start production server
```

### Client Commands
```bash
cd client

npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Check code quality
```

## 🌐 Access Points

| Location | URL |
|----------|-----|
| Home Page | http://localhost:5173 |
| Flights | http://localhost:5173/flights |
| Tours | http://localhost:5173/national-tours |
| Visas | http://localhost:5173/visas |
| Services | http://localhost:5173/services |
| Contact | http://localhost:5173/contact |
| About | http://localhost:5173/about |
| **Admin Login** | **http://localhost:5173/admin/login** |
| Admin Dashboard | http://localhost:5173/admin |
| Bookings Management | http://localhost:5173/admin/bookings |
| Inquiries | http://localhost:5173/admin/inquiries |

## 📝 Key Pages Created

### Public Pages ✅
- **Home** - Landing page with hero, services, tours, testimonials
- **Flights** - International flight routes
- **National Tours** - Tours within Azerbaijan
- **Family Tours** - Family packages
- **Business Tours** - Corporate travel
- **Visas** - Study visas (Europe + Baku) with tabbed interface
- **Services** - Business & real estate consultancy
- **Contact** - Booking form with validation
- **About** - Company information

### Admin Pages ✅
- **Login** - JWT authentication
- **Dashboard** - Overview with stats
- **Bookings** - Full CRUD + CSV export
- **Inquiries** - Contact management
- **Packages** - Tour management (ready to add)

## 🎨 Design Features

✨ **Luxury Dark Theme**
- Navy primary: #0B1426
- Gold accent: #C9A84C
- Smooth animations with Framer Motion
- Glass morphism effects
- Parallax scrolling

📱 **Fully Responsive**
- Mobile first design
- Tablet & desktop optimized
- Touch-friendly navigation

🚀 **Performance**
- Code splitting with React.lazy()
- Image lazy loading
- Optimized animations
- React Query caching

## 🔐 Security Highlights

✅ **Backend Protected**
- Rate limiting on auth routes
- Password hashing (bcrypt 12 rounds)
- JWT tokens (15min access, 7d refresh)
- CORS enabled for frontend only
- Input sanitization
- NoSQL injection protection
- XSS prevention

✅ **Frontend Secure**
- httpOnly cookie storage
- Token auto-refresh
- Protected routes
- Form validation (client + server)

## 📧 Email Setup (Optional)

To enable booking & inquiry emails:

1. Get Gmail App Password:
   - Enable 2FA on Google Account
   - Generate app password
   
2. Update .env:
   ```
   EMAIL_USER=your@gmail.com
   EMAIL_PASS=your_app_password
   ADMIN_EMAIL=admin@azureroutes.com
   ```

3. Restart server

## 🐛 Troubleshooting

### "Cannot connect to MongoDB"
```bash
# Make sure MongoDB is running
mongod
# Or use MongoDB Atlas cloud connection in .env
```

### "Port already in use"
```bash
# Backend port 5000
lsof -i :5000
kill -9 <PID>

# Frontend port 5173
lsof -i :5173
kill -9 <PID>
```

### "CORS error"
- Verify CLIENT_URL in .env matches frontend URL
- Check browser console for exact error

### Components not updating
```bash
cd client
npm install
npm run dev
```

## 📚 Project Files

| File | Purpose |
|------|---------|
| `README.md` | Full documentation |
| `PROJECT_STRUCTURE.md` | Detailed file structure |
| `server/app.js` | Express server entry |
| `client/src/App.jsx` | React app entry |
| `.env.example` | Environment template |

## 🎓 Learning Resources

This project demonstrates:
- ✅ Full-stack JavaScript (MERN)
- ✅ JWT authentication
- ✅ RESTful API design
- ✅ React Hooks & custom hooks
- ✅ Zustand state management
- ✅ TailwindCSS styling
- ✅ Framer Motion animations
- ✅ MongoDB & Mongoose
- ✅ Express middleware
- ✅ Form validation
- ✅ Error handling
- ✅ Security best practices

## 🚀 Next Steps

1. ✅ Run both servers
2. ✅ Visit home page
3. ✅ Test booking form
4. ✅ Login as admin
5. ✅ Manage bookings
6. ✅ Customize content
7. ✅ Add your own packages
8. ✅ Setup email notifications
9. ✅ Deploy to production

## 📞 Need Help?

- Check `README.md` for full documentation
- Review `PROJECT_STRUCTURE.md` for file organization
- Check browser console for errors
- Check terminal output for server errors

---

**Happy coding! 🎉**

Built with ❤️ by AzureRoutes Travel
