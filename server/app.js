import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import mongoSanitize from 'mongo-sanitize';
import xss from 'xss-clean';
import hpp from 'hpp';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';

import authRoutes from './routes/auth.js';
import bookingRoutes from './routes/bookings.js';
import contactRoutes from './routes/contact.js';
import packageRoutes from './routes/packages.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();

// ==================== SECURITY MIDDLEWARE ====================
app.use(helmet());

// Allow multiple client origins (use env CLIENT_URL as comma-separated list)
const defaultClientUrls = (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map(s => s.trim());
const devAdditional = ['http://localhost:5174']; // include common alternate Vite dev port
const allowedOrigins = Array.from(new Set([...defaultClientUrls, ...devAdditional]));

app.use(cors({
  origin: (origin, callback) => {
    // allow non-browser tools like curl/postman (no origin)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error(`CORS policy: origin ${origin} not allowed`));
  },
  credentials: true
}));

// mongo-sanitize exports a sanitizer function, not Express middleware.
// Wrap it so we sanitize request objects on each request.
app.use((req, res, next) => {
  try {
    if (req.body) req.body = mongoSanitize(req.body);
    if (req.query) req.query = mongoSanitize(req.query);
    if (req.params) req.params = mongoSanitize(req.params);
  } catch (e) {
    // If sanitization fails, continue without blocking the request
    console.warn('mongoSanitize warning:', e && e.message ? e.message : e);
  }
  next();
});
app.use(xss());
app.use(hpp());

// ==================== RATE LIMITING ====================
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});

const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // limit each IP to 5 auth attempts per hour
  message: 'Too many login attempts, please try again later.'
});

app.use(globalLimiter);

// ==================== BODY PARSER & COOKIE PARSER ====================
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(cookieParser());

// ==================== DEMO MODE / DATABASE CONNECTION ====================
const demoMode = (process.env.DEMO === 'true') || !process.env.MONGO_URI;

if (demoMode) {
  console.log('⚠️ Running in DEMO mode - no MongoDB connection required');

  // In-memory demo data (expanded to include family, umrah, and business packages)
  const demoPackages = [
    { id: 'pkg1', title: 'Baku → Qabala - Day & Weekend Tours', category: 'national-tour', destination: 'Qabala, Azerbaijan', duration: '2-3 days', priceFrom: 280, description: 'Scenic drive from Baku to Qabala with nature trails, cable car and cultural sites.', highlights: ['Cable car','Nohur Lake','Local cuisine experiences'], includes: ['Transport from Baku','Hotel (where applicable)','Guided tours'], images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'], rating: 4.7, isActive: true },
    { id: 'pkg2', title: 'Baku → Quba - Family & Cultural Escape', category: 'national-tour', destination: 'Quba, Azerbaijan', duration: '3 days', priceFrom: 350, description: 'Explore the famous Red Village and mountain scenery on a family-friendly itinerary.', highlights: ['Qechresh Market','Red Village','Mountain walks'], includes: ['Transport','Accommodation','Meals','Guide'], images: ['https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800'], rating: 4.6, isActive: true },
    { id: 'pkg3', title: 'Baku → Shahdag - Ski & Mountain Retreat', category: 'national-tour', destination: 'Shahdag, Azerbaijan', duration: '3-4 days', priceFrom: 420, description: 'Skiing, spa and alpine views at Shahdag resort — perfect for winter escapes.', highlights: ['Ski slopes','Spa','Mountain dining'], includes: ['Transfers','Hotel','Lift pass (optional)'], images: ['https://images.unsplash.com/photo-1551632786-de41ffe676d8?w=800'], rating: 4.8, isActive: true },
    { id: 'pkg4', title: 'Baku → Sheki - Heritage & Silk Road', category: 'national-tour', destination: 'Sheki, Azerbaijan', duration: '2-3 days', priceFrom: 300, description: 'Discover Sheki’s khans palace, traditional crafts and historical bazaars.', highlights: ['Khan Palace','Sheki Khans House','Local sweets'], includes: ['Transport','Accommodation','Guided visits'], images: ['https://images.unsplash.com/photo-1505765050386-6f6b5b9d1b35?w=800'], rating: 4.7, isActive: true },
    { id: 'pkg5', title: 'Baku → Karabakh - Cultural & Historic Tour', category: 'national-tour', destination: 'Karabakh Region, Azerbaijan', duration: '3-5 days', priceFrom: 520, description: 'Guided visits to restored sites, cultural encounters and picturesque landscapes.', highlights: ['Restored monuments','Local cuisine','Photographic spots'], includes: ['Transport','Hotels','Guides','Permits (if required)'], images: ['https://images.unsplash.com/photo-1526779259212-5f4a6e3a1a7b?w=800'], rating: 4.6, isActive: true },

    // Family deal packages
    { id: 'pkg6', title: 'Family Deal - 3 Day Baku & Surrounds', category: 'family-tour', destination: 'Baku + Surroundings', duration: '3 days', priceFrom: 520, description: 'Compact family-friendly itinerary with kid-friendly attractions and comfortable stays.', highlights: ['Old City','Miniature Park','Beach time'], includes: ['Hotel','Breakfast','Transport','Family activities'], images: ['https://images.unsplash.com/photo-1494475673543-6f1b3c6b8b89?w=800'], rating: 4.7, isActive: true },
    { id: 'pkg7', title: 'Family Deal - 5 Day Adventure', category: 'family-tour', destination: 'Baku, Quba & Qabala', duration: '5 days', priceFrom: 850, description: 'Five-day family adventure covering cultural sites and mountain fun.', highlights: ['Quba','Qabala','Family activities'], includes: ['Transport','Hotels','Activities','Guide'], images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800'], rating: 4.8, isActive: true },
    { id: 'pkg8', title: 'Family Deal - 7 Day Explorer', category: 'family-tour', destination: 'Baku, Sheki, Gabala, Karabakh', duration: '7 days', priceFrom: 1250, description: 'A week-long family-friendly tour across Azerbaijan’s top family destinations.', highlights: ['Sheki','Qabala','Cultural shows','Nature walks'], includes: ['Hotels','Meals','Transport','Excursions'], images: ['https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800'], rating: 4.9, isActive: true },

    // Umrah packages
    { id: 'pkg9', title: 'Umrah Express - 3 Days', category: 'umrah', destination: 'Saudi Arabia', duration: '3 days', priceFrom: 350, description: 'Short Umrah for travelers seeking a quick spiritual visit.', highlights: ['Flights','2 nights hotel near Haram','Guided Umrah rituals'], includes: ['Flights','Accommodation','Meals','Guide'], images: ['https://images.unsplash.com/photo-1509968853706-18a9d9aeb6d1?w=800'], rating: 4.8, isActive: true },
    { id: 'pkg10', title: 'Umrah Comfort - 5 Days', category: 'umrah', destination: 'Saudi Arabia', duration: '5 days', priceFrom: 550, description: 'Five-day Umrah package with comfortable stays and guided support.', highlights: ['Hotel near Haram','Guided visits','Transport included'], includes: ['Flights','Hotel','Meals','Umrah guide'], images: ['https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?w=800'], rating: 4.9, isActive: true },
    { id: 'pkg11', title: 'Umrah Standard - 7 Days', category: 'umrah', destination: 'Saudi Arabia', duration: '7 days', priceFrom: 850, description: 'A full week for worship, rest and short tours.', highlights: ['Complete Umrah rituals','Local support','Optional Medina visit'], includes: ['Flights','Hotel','Meals','Guide'], images: ['https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800'], rating: 4.9, isActive: true },
    { id: 'pkg12', title: 'Umrah Extended - 15 Days', category: 'umrah', destination: 'Saudi Arabia', duration: '15 days', priceFrom: 1500, description: 'Extended package for those who want a deeper spiritual experience and travel.', highlights: ['Multiple city visits','Relaxed schedule','Guidance & support'], includes: ['Flights','Hotels','Meals','Guided tours'], images: ['https://images.unsplash.com/photo-1489171084589-9b5031ebcf9b?w=800'], rating: 4.9, isActive: true },
    { id: 'pkg13', title: 'Umrah Comprehensive - 30 Days', category: 'umrah', destination: 'Saudi Arabia', duration: '30 days', priceFrom: 2800, description: 'A month-long spiritual program with deep support and optional regional tours.', highlights: ['Extended stays','Full support','Pilgrimage guidance'], includes: ['Flights','Accommodation','Meals','Guides','Local transport'], images: ['https://images.unsplash.com/photo-1505765050386-6f6b5b9d1b35?w=800'], rating: 5.0, isActive: true },

    // Business tours
    { id: 'pkg14', title: 'Dubai → Baku Executive Business Package', category: 'business-tour', destination: 'Baku, Azerbaijan', duration: '4 days', priceFrom: 1400, description: 'Executive business travel from Dubai with meetings, hosting and networking events.', highlights: ['VIP transfers','Meeting rooms','Networking dinners'], includes: ['Flights','5-star hotel','Meeting rooms','Transfers'], images: ['https://images.unsplash.com/photo-1508385082359-f2d8e8f7a3a5?w=800'], rating: 4.8, isActive: true },
    { id: 'pkg15', title: 'Istanbul → Baku - Trade & Investment Delegation', category: 'business-tour', destination: 'Baku, Azerbaijan', duration: '5 days', priceFrom: 1300, description: 'Delegation-style visits for investors and trade delegations from Turkey to Azerbaijan.', highlights: ['Business matchmaking','Site visits','Investment briefings'], includes: ['Flights','Accommodation','Events','Local transport'], images: ['https://images.unsplash.com/photo-1542223616-1b9b8b6b3b2e?w=800'], rating: 4.7, isActive: true },
    { id: 'pkg16', title: 'Mumbai → Baku - Corporate Exchange', category: 'business-tour', destination: 'Baku, Azerbaijan', duration: '6 days', priceFrom: 1600, description: 'Corporate exchange program focusing on tech and energy partnerships.', highlights: ['Company visits','Networking','Strategy workshops'], includes: ['Flights','Hotel','Workshops','Transfers'], images: ['https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800'], rating: 4.6, isActive: true },
    { id: 'pkg17', title: 'Riyadh → Baku - Energy Sector Business Tour', category: 'business-tour', destination: 'Baku, Azerbaijan', duration: '5 days', priceFrom: 1500, description: 'Focused visits for energy sector professionals and government delegations.', highlights: ['Industry briefings','Company meetings','Technical site visits'], includes: ['Flights','Accommodation','Transport','Meetings'], images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800'], rating: 4.7, isActive: true }
  ];

  const demoBookings = [];
  const demoContacts = [];
  const demoAdmins = [{ id: 'admin-demo', username: 'admin', password: 'admin@123', email: 'admin@azureroutes.com' }];

  // Packages routes (mimic real API response shape)
  app.get('/api/packages', (req, res) => {
    const { page = 1, limit = 10, category } = req.query;
    let filtered = demoPackages.filter(p => p.isActive);
    if (category) filtered = filtered.filter(p => p.category === category);
    const total = filtered.length;
    const p = parseInt(page);
    const l = parseInt(limit);
    const start = (p - 1) * l;
    const paged = filtered.slice(start, start + l);
    res.json({ success: true, total, page: p, limit: l, pages: Math.ceil(total / l), packages: paged });
  });

  app.get('/api/packages/:id', (req, res) => {
    const pkg = demoPackages.find(p => p.id === req.params.id || p.id === req.params.id);
    if (!pkg) return res.status(404).json({ success: false, message: 'Package not found' });
    res.json({ success: true, package: pkg });
  });

  // Bookings
  app.post('/api/bookings', (req, res) => {
    const id = `b_${Date.now()}`;
    const booking = { id, ...req.body, status: 'pending', createdAt: new Date() };
    demoBookings.unshift(booking);
    res.status(201).json({ success: true, message: 'Booking created successfully', booking });
  });

  app.get('/api/bookings', (req, res) => {
    const { status, page = 1, limit = 10 } = req.query;
    let filtered = demoBookings.slice();
    if (status) filtered = filtered.filter(b => b.status === status);
    const total = filtered.length;
    const p = parseInt(page);
    const l = parseInt(limit);
    const start = (p - 1) * l;
    const paged = filtered.slice(start, start + l);
    res.json({ success: true, total, page: p, limit: l, pages: Math.ceil(total / l), bookings: paged });
  });

  // Contact
  app.post('/api/contact', (req, res) => {
    const id = `c_${Date.now()}`;
    const contact = { id, ...req.body, isRead: false, createdAt: new Date() };
    demoContacts.unshift(contact);
    res.status(201).json({ success: true, message: 'Contact received', contact });
  });

  app.get('/api/contact', (req, res) => {
    const { page = 1, limit = 10, isRead } = req.query;
    let filtered = demoContacts.slice();
    if (typeof isRead !== 'undefined') {
      const flag = isRead === 'true';
      filtered = filtered.filter(c => c.isRead === flag);
    }
    const total = filtered.length;
    const p = parseInt(page);
    const l = parseInt(limit);
    const start = (p - 1) * l;
    const paged = filtered.slice(start, start + l);
    res.json({ success: true, total, page: p, limit: l, pages: Math.ceil(total / l), contacts: paged });
  });

  // Auth (minimal demo)
  app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    const admin = demoAdmins.find(a => a.username === username && a.password === password);
    if (!admin) return res.status(401).json({ message: 'Invalid credentials' });
    return res.json({ admin: { id: admin.id, username: admin.username, email: admin.email } });
  });

  app.get('/api/auth/me', (req, res) => {
    // Return demo admin info
    res.json({ admin: { id: demoAdmins[0].id, username: demoAdmins[0].username, email: demoAdmins[0].email } });
  });

} else {
  // Connect to MongoDB when not in demo mode
  mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
    .then(() => console.log('✓ MongoDB connected'))
    .catch(err => {
      console.error('✗ MongoDB connection error:', err);
      process.exit(1);
    });

  // ==================== API ROUTES ====================
  app.use('/api/auth', authLimiter, authRoutes);
  app.use('/api/bookings', bookingRoutes);
  app.use('/api/contact', contactRoutes);
  app.use('/api/packages', packageRoutes);

}

// ==================== HEALTH CHECK ====================
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// ==================== 404 HANDLER ====================
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// ==================== ERROR HANDLER ====================
app.use(errorHandler);

// ==================== SERVER START ====================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📧 Email notifications configured: ${process.env.EMAIL_USER}`);
});
