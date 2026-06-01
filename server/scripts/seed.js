import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';
import Package from '../models/Package.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✓ Connected to MongoDB');

    // Clear existing data
    await Admin.deleteMany({});
    await Package.deleteMany({});

    // Create default admin
    const admin = new Admin({
      username: 'admin',
      passwordHash: 'admin@123',
      email: 'admin@azureroutes.com',
      role: 'admin',
      isActive: true
    });

    await admin.save();
    console.log('✓ Default admin created (username: admin, password: admin@123)');

    // Create sample packages
    const packages = [
      // National tours (Baku origin)
      {
        title: 'Baku → Qabala - Day & Weekend Tours',
        category: 'national-tour',
        destination: 'Qabala, Azerbaijan',
        duration: '2-3 days',
        priceFrom: 280,
        description: 'Scenic drive from Baku to Qabala with nature trails, cable car and cultural sites.',
        highlights: ['Cable car', 'Nohur Lake', 'Local cuisine experiences'],
        includes: ['Transport from Baku', 'Hotel (where applicable)', 'Guided tours'],
        images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'],
        rating: 4.7,
        isActive: true
      },
      {
        title: 'Baku → Quba - Family & Cultural Escape',
        category: 'national-tour',
        destination: 'Quba, Azerbaijan',
        duration: '3 days',
        priceFrom: 350,
        description: 'Explore the famous Red Village and mountain scenery on a family-friendly itinerary.',
        highlights: ['Qechresh Market', 'Red Village', 'Mountain walks'],
        includes: ['Transport', 'Accommodation', 'Meals', 'Guide'],
        images: ['https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800'],
        rating: 4.6,
        isActive: true
      },
      {
        title: 'Baku → Shahdag - Ski & Mountain Retreat',
        category: 'national-tour',
        destination: 'Shahdag, Azerbaijan',
        duration: '3-4 days',
        priceFrom: 420,
        description: 'Skiing, spa and alpine views at Shahdag resort — perfect for winter escapes.',
        highlights: ['Ski slopes', 'Spa', 'Mountain dining'],
        includes: ['Transfers', 'Hotel', 'Lift pass (optional)'],
        images: ['https://images.unsplash.com/photo-1551632786-de41ffe676d8?w=800'],
        rating: 4.8,
        isActive: true
      },
      {
        title: 'Baku → Sheki - Heritage & Silk Road',
        category: 'national-tour',
        destination: 'Sheki, Azerbaijan',
        duration: '2-3 days',
        priceFrom: 300,
        description: 'Discover Sheki’s khans palace, traditional crafts and historical bazaars.',
        highlights: ['Khan Palace', 'Sheki Khans House', 'Local sweets'],
        includes: ['Transport', 'Accommodation', 'Guided visits'],
        images: ['https://images.unsplash.com/photo-1505765050386-6f6b5b9d1b35?w=800'],
        rating: 4.7,
        isActive: true
      },
      {
        title: 'Baku → Karabakh - Cultural & Historic Tour',
        category: 'national-tour',
        destination: 'Karabakh Region, Azerbaijan',
        duration: '3-5 days',
        priceFrom: 520,
        description: 'Guided visits to restored sites, cultural encounters and picturesque landscapes.',
        highlights: ['Restored monuments', 'Local cuisine', 'Photographic spots'],
        includes: ['Transport', 'Hotels', 'Guides', 'Permits (if required)'],
        images: ['https://images.unsplash.com/photo-1526779259212-5f4a6e3a1a7b?w=800'],
        rating: 4.6,
        isActive: true
      },

      // Family deal packages (3 / 5 / 7 days)
      {
        title: 'Family Deal - 3 Day Baku & Surrounds',
        category: 'family-tour',
        destination: 'Baku + Surroundings',
        duration: '3 days',
        priceFrom: 520,
        description: 'Compact family-friendly itinerary with kid-friendly attractions and comfortable stays.',
        highlights: ['Old City', 'Miniature Park', 'Beach time'],
        includes: ['Hotel', 'Breakfast', 'Transport', 'Family activities'],
        images: ['https://images.unsplash.com/photo-1494475673543-6f1b3c6b8b89?w=800'],
        rating: 4.7,
        isActive: true
      },
      {
        title: 'Family Deal - 5 Day Adventure',
        category: 'family-tour',
        destination: 'Baku, Quba & Qabala',
        duration: '5 days',
        priceFrom: 850,
        description: 'Five-day family adventure covering cultural sites and mountain fun.',
        highlights: ['Quba', 'Qabala', 'Family activities'],
        includes: ['Transport', 'Hotels', 'Activities', 'Guide'],
        images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800'],
        rating: 4.8,
        isActive: true
      },
      {
        title: 'Family Deal - 7 Day Explorer',
        category: 'family-tour',
        destination: 'Baku, Sheki, Gabala, Karabakh',
        duration: '7 days',
        priceFrom: 1250,
        description: 'A week-long family-friendly tour across Azerbaijan’s top family destinations.',
        highlights: ['Sheki', 'Qabala', 'Cultural shows', 'Nature walks'],
        includes: ['Hotels', 'Meals', 'Transport', 'Excursions'],
        images: ['https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800'],
        rating: 4.9,
        isActive: true
      },

      // Umrah package deals (3,5,7,15,30 days)
      {
        title: 'Umrah Express - 3 Days',
        category: 'umrah',
        destination: 'Saudi Arabia',
        duration: '3 days',
        priceFrom: 350,
        description: 'Short Umrah for travelers seeking a quick spiritual visit.',
        highlights: ['Flights', '2 nights hotel near Haram', 'Guided Umrah rituals'],
        includes: ['Flights', 'Accommodation', 'Meals', 'Guide'],
        images: ['https://images.unsplash.com/photo-1509968853706-18a9d9aeb6d1?w=800'],
        rating: 4.8,
        isActive: true
      },
      {
        title: 'Umrah Comfort - 5 Days',
        category: 'umrah',
        destination: 'Saudi Arabia',
        duration: '5 days',
        priceFrom: 550,
        description: 'Five-day Umrah package with comfortable stays and guided support.',
        highlights: ['Hotel near Haram', 'Guided visits', 'Transport included'],
        includes: ['Flights', 'Hotel', 'Meals', 'Umrah guide'],
        images: ['https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?w=800'],
        rating: 4.9,
        isActive: true
      },
      {
        title: 'Umrah Standard - 7 Days',
        category: 'umrah',
        destination: 'Saudi Arabia',
        duration: '7 days',
        priceFrom: 850,
        description: 'A full week for worship, rest and short tours.',
        highlights: ['Complete Umrah rituals', 'Local support', 'Optional Medina visit'],
        includes: ['Flights', 'Hotel', 'Meals', 'Guide'],
        images: ['https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800'],
        rating: 4.9,
        isActive: true
      },
      {
        title: 'Umrah Extended - 15 Days',
        category: 'umrah',
        destination: 'Saudi Arabia',
        duration: '15 days',
        priceFrom: 1500,
        description: 'Extended package for those who want a deeper spiritual experience and travel.',
        highlights: ['Multiple city visits', 'Relaxed schedule', 'Guidance & support'],
        includes: ['Flights', 'Hotels', 'Meals', 'Guided tours'],
        images: ['https://images.unsplash.com/photo-1489171084589-9b5031ebcf9b?w=800'],
        rating: 4.9,
        isActive: true
      },
      {
        title: 'Umrah Comprehensive - 30 Days',
        category: 'umrah',
        destination: 'Saudi Arabia',
        duration: '30 days',
        priceFrom: 2800,
        description: 'A month-long spiritual program with deep support and optional regional tours.',
        highlights: ['Extended stays', 'Full support', 'Pilgrimage guidance'],
        includes: ['Flights', 'Accommodation', 'Meals', 'Guides', 'Local transport'],
        images: ['https://images.unsplash.com/photo-1505765050386-6f6b5b9d1b35?w=800'],
        rating: 5.0,
        isActive: true
      },

      // Business tours from different countries to Azerbaijan
      {
        title: 'Dubai → Baku Executive Business Package',
        category: 'business-tour',
        destination: 'Baku, Azerbaijan',
        duration: '4 days',
        priceFrom: 1400,
        description: 'Executive business travel from Dubai with meetings, hosting and networking events.',
        highlights: ['VIP transfers', 'Meeting rooms', 'Networking dinners'],
        includes: ['Flights', '5-star hotel', 'Meeting rooms', 'Transfers'],
        images: ['https://images.unsplash.com/photo-1508385082359-f2d8e8f7a3a5?w=800'],
        rating: 4.8,
        isActive: true
      },
      {
        title: 'Istanbul → Baku - Trade & Investment Delegation',
        category: 'business-tour',
        destination: 'Baku, Azerbaijan',
        duration: '5 days',
        priceFrom: 1300,
        description: 'Delegation-style visits for investors and trade delegations from Turkey to Azerbaijan.',
        highlights: ['Business matchmaking', 'Site visits', 'Investment briefings'],
        includes: ['Flights', 'Accommodation', 'Events', 'Local transport'],
        images: ['https://images.unsplash.com/photo-1542223616-1b9b8b6b3b2e?w=800'],
        rating: 4.7,
        isActive: true
      },
      {
        title: 'Mumbai → Baku - Corporate Exchange',
        category: 'business-tour',
        destination: 'Baku, Azerbaijan',
        duration: '6 days',
        priceFrom: 1600,
        description: 'Corporate exchange program focusing on tech and energy partnerships.',
        highlights: ['Company visits', 'Networking', 'Strategy workshops'],
        includes: ['Flights', 'Hotel', 'Workshops', 'Transfers'],
        images: ['https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800'],
        rating: 4.6,
        isActive: true
      },
      {
        title: 'Riyadh → Baku - Energy Sector Business Tour',
        category: 'business-tour',
        destination: 'Baku, Azerbaijan',
        duration: '5 days',
        priceFrom: 1500,
        description: 'Focused visits for energy sector professionals and government delegations.',
        highlights: ['Industry briefings', 'Company meetings', 'Technical site visits'],
        includes: ['Flights', 'Accommodation', 'Transport', 'Meetings'],
        images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800'],
        rating: 4.7,
        isActive: true
      }
    ];

    await Package.insertMany(packages);
    console.log(`✓ ${packages.length} sample packages created`);

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✓ Database seeded successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Admin Credentials:');
    console.log('  Username: admin');
    console.log('  Password: admin@123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('✗ Seed error:', err);
    process.exit(1);
  }
};

seedDatabase();
