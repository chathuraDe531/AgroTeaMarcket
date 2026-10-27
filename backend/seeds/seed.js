const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

// Load env
dotenv.config({ path: __dirname + '/../.env' });

// Models
const User = require('../models/User');
const Place = require('../models/Place');
const Agent = require('../models/Agent');
const Rate = require('../models/Rate');
const Collection = require('../models/Collection');
const BankCard = require('../models/BankCard');
const Transaction = require('../models/Transaction');

const PLACES_DATA = [
  { name: 'Deniyaya', region: 'Southern Province', description: 'Major tea cultivation and processing hub in Matara district' },
  { name: 'Neluwa', region: 'Southern Province', description: 'Rainforest fringe tea smallholding community' },
  { name: 'Akuressa', region: 'Southern Province', description: 'Vibrant tea auction and collection center' },
  { name: 'Morawaka', region: 'Southern Province', description: 'High-yield low-grown tea valleys' },
  { name: 'Urubokka', region: 'Southern Province', description: 'Fertile hills known for robust orthodox leaf production' },
  { name: 'Hingalgoda', region: 'Southern Province', description: 'Renowned for award-winning high quality tea factories' },
];

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/agroteamarket';
    await mongoose.connect(mongoUri);
    console.log('🌱 Connected to MongoDB for seeding...');

    // Clear previous collections
    await User.deleteMany({});
    await Place.deleteMany({});
    await Agent.deleteMany({});
    await Rate.deleteMany({});
    await Collection.deleteMany({});
    await BankCard.deleteMany({});
    await Transaction.deleteMany({});
    console.log('🧹 Cleared existing database records.');

    // 1. Seed Places
    const createdPlaces = await Place.insertMany(PLACES_DATA);
    console.log(`✅ Seeded ${createdPlaces.length} places.`);

    const deniyaya = createdPlaces.find((p) => p.name === 'Deniyaya');
    const neluwa = createdPlaces.find((p) => p.name === 'Neluwa');
    const akuressa = createdPlaces.find((p) => p.name === 'Akuressa');

    // 2. Seed Agents
    const AGENTS_DATA = [
      {
        name: 'Sunil Perera',
        phone: '+94 71 234 5678',
        place: deniyaya._id,
        placeName: deniyaya.name,
        rating: 4.8,
        collections: 1250,
        badge: 'Top Rated',
      },
      {
        name: 'Kamal Gunaratne',
        phone: '+94 77 987 6543',
        place: deniyaya._id,
        placeName: deniyaya.name,
        rating: 4.5,
        collections: 980,
        badge: 'Reliable',
      },
      {
        name: 'Nimal Siriwardena',
        phone: '+94 70 555 1122',
        place: deniyaya._id,
        placeName: deniyaya.name,
        rating: 4.2,
        collections: 750,
        badge: '',
      },
      {
        name: 'Anura Kumara',
        phone: '+94 71 000 1111',
        place: neluwa._id,
        placeName: neluwa.name,
        rating: 4.9,
        collections: 2100,
        badge: 'Elite',
      },
      {
        name: 'Dilshan Silva',
        phone: '+94 77 222 3333',
        place: neluwa._id,
        placeName: neluwa.name,
        rating: 4.3,
        collections: 600,
        badge: '',
      },
      {
        name: 'Pathum Nissanka',
        phone: '+94 75 444 5555',
        place: akuressa._id,
        placeName: akuressa.name,
        rating: 4.7,
        collections: 1100,
        badge: 'Fast Pay',
      },
    ];

    const createdAgents = await Agent.insertMany(AGENTS_DATA);
    console.log(`✅ Seeded ${createdAgents.length} agents.`);

    // 3. Seed Demo Users
    const salt = await bcrypt.genSalt(10);
    const demoPasswordHash = await bcrypt.hash('Farmer@123', salt);
    const adminPasswordHash = await bcrypt.hash('Admin@123', salt);

    const demoFarmer = await User.create({
      firstName: 'Kamal',
      lastName: 'Perera',
      username: 'kamal_tea',
      email: 'farmer@agrotea.com',
      mobile: '+94771234567',
      location: 'Palawatta',
      password: demoPasswordHash,
      role: 'farmer',
    });

    const demoAdmin = await User.create({
      firstName: 'Admin',
      lastName: 'Manager',
      username: 'admin',
      email: 'admin@agrotea.com',
      mobile: '+94770000000',
      location: 'Deniyaya',
      password: adminPasswordHash,
      role: 'admin',
    });

    console.log('✅ Seeded demo farmer (farmer@agrotea.com / Farmer@123)');
    console.log('✅ Seeded demo admin (admin@agrotea.com / Admin@123)');

    // 4. Seed Current Tea Market Rate
    await Rate.create({
      ratePerKg: 185.50,
      grade: 'Super Leaf',
      effectiveDate: new Date(),
      isActive: true,
      notes: 'Official Southern Tea Smallholders Market Rate',
    });
    console.log('✅ Seeded tea market rate: Rs. 185.50 / Kg');

    // 5. Seed 12 Months of Collections for Demo Farmer
    const MONTHS = [
      { month: 0, days: [4, 14, 22], baseKg: 75, fert: 2500, adv: 2000 },
      { month: 1, days: [5, 18, 25], baseKg: 70, fert: 2000, adv: 1000 },
      { month: 2, days: [10, 20, 28], baseKg: 60, fert: 2000, adv: 500 },
      { month: 3, days: [2, 12, 22], baseKg: 80, fert: 3000, adv: 3000 },
      { month: 4, days: [8, 18, 26], baseKg: 75, fert: 3000, adv: 2000 },
      { month: 5, days: [6, 16, 27], baseKg: 70, fert: 2500, adv: 1500 },
      { month: 6, days: [5, 15, 25], baseKg: 65, fert: 2500, adv: 1000 },
      { month: 7, days: [10, 20, 29], baseKg: 68, fert: 2000, adv: 1000 },
      { month: 8, days: [4, 14, 24], baseKg: 74, fert: 2500, adv: 2000 },
      { month: 9, days: [7, 17, 27], baseKg: 78, fert: 2500, adv: 2500 },
      { month: 10, days: [5, 15, 23], baseKg: 69, fert: 2000, adv: 1500 },
      { month: 11, days: [3, 13, 22], baseKg: 82, fert: 3000, adv: 3500 },
    ];

    const currentYear = new Date().getFullYear();
    const collectionsToInsert = [];

    MONTHS.forEach((m) => {
      m.days.forEach((day, idx) => {
        const weight = parseFloat((m.baseKg + (idx * 15)).toFixed(2));
        const rate = 185.50;
        const gross = parseFloat((weight * rate).toFixed(2));
        const fert = idx === 0 ? m.fert : 0;
        const adv = idx === 0 ? m.adv : 0;
        const trans = parseFloat((gross * 0.02).toFixed(2));
        const net = parseFloat((gross - (fert + adv + trans)).toFixed(2));

        collectionsToInsert.push({
          farmer: demoFarmer._id,
          agent: createdAgents[idx % createdAgents.length]._id,
          weight,
          ratePerKg: rate,
          grossAmount: gross,
          deductions: {
            fertilizer: fert,
            advanced: adv,
            transport: trans,
          },
          netAmount: net,
          qualityGrade: 'Super Leaf',
          collectionDate: new Date(currentYear, m.month, day, 9, 30),
          status: 'verified',
        });
      });
    });

    await Collection.insertMany(collectionsToInsert);
    console.log(`✅ Seeded ${collectionsToInsert.length} collection deliveries across all 12 months.`);

    // 6. Seed Bank Cards
    const demoCard = await BankCard.create({
      user: demoFarmer._id,
      cardNumber: '4242424242424242',
      cardLast4: '4242',
      cardholderName: 'Kamal Perera',
      expiryDate: '12/28',
      bankName: 'Bank of Ceylon',
      isDefault: true,
    });
    console.log('✅ Seeded demo bank card (**** 4242)');

    // 7. Seed Transactions
    await Transaction.insertMany([
      {
        user: demoFarmer._id,
        amount: 25000,
        type: 'withdrawal',
        description: 'Withdrawal to Bank of Ceylon',
        status: 'completed',
        cardLast4: '4242',
        bankName: 'Bank of Ceylon',
        date: new Date(currentYear, 5, 20),
      },
      {
        user: demoFarmer._id,
        amount: 15000,
        type: 'withdrawal',
        description: 'Mid-month Advance Withdrawal',
        status: 'completed',
        cardLast4: '4242',
        bankName: 'Bank of Ceylon',
        date: new Date(currentYear, 6, 12),
      },
      {
        user: demoFarmer._id,
        amount: 5000,
        type: 'withdrawal',
        description: 'Withdrawal Processing',
        status: 'pending',
        cardLast4: '4242',
        bankName: 'Bank of Ceylon',
        date: new Date(currentYear, 7, 5),
      },
    ]);
    console.log('✅ Seeded demo financial transactions.');

    console.log('🎉 Seeding successfully completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    process.exit(1);
  }
};

seedDatabase();
