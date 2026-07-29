// Seeds the database with an admin user, sample customers, services, and slots.
// Run with: npm run seed  (from the backend/ directory)
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Service = require('../models/Service');
const Slot = require('../models/Slot');
const Booking = require('../models/Booking');
const { ensureSlotsForService } = require('../utils/generateSlots');

const services = [
  {
    serviceName: 'Physiotherapy Session',
    description:
      'One-on-one physiotherapy session focused on pain relief, injury recovery, and improving strength and range of motion for seniors.',
    duration: 45,
    price: 1200,
    category: 'Physical Therapy',
  },
  {
    serviceName: 'Senior Yoga Program',
    description:
      'Gentle, chair-friendly yoga sessions designed to improve flexibility, balance, and relaxation for older adults.',
    duration: 60,
    price: 800,
    category: 'Fitness',
  },
  {
    serviceName: 'Mobility Assessment',
    description:
      'Comprehensive evaluation of balance, gait, and mobility to identify fall risks and create a personalized improvement plan.',
    duration: 30,
    price: 900,
    category: 'Assessment',
  },
  {
    serviceName: 'Home Care Consultation',
    description:
      'In-depth consultation to plan safe, comfortable, and dignified home care arrangements for seniors and their families.',
    duration: 40,
    price: 1000,
    category: 'Consultation',
  },
  {
    serviceName: 'Nutrition Counseling',
    description:
      'Personalized dietary guidance to support healthy aging, manage chronic conditions, and maintain energy and vitality.',
    duration: 30,
    price: 700,
    category: 'Nutrition',
  },
  {
    serviceName: 'Mental Wellness Session',
    description:
      'Supportive counseling session focused on emotional wellbeing, stress management, and maintaining a positive outlook.',
    duration: 50,
    price: 1100,
    category: 'Mental Health',
  },
];

const seed = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Service.deleteMany({}),
      Slot.deleteMany({}),
      Booking.deleteMany({}),
    ]);

    console.log('Creating admin user...');
    await User.create({
      name: 'Admin User',
      email: 'admin@kineticage.com',
      password: 'Admin@123',
      phone: '9000000000',
      role: 'admin',
    });

    console.log('Creating sample customer...');
    await User.create({
      name: 'Rina Gupta',
      email: 'customer@kineticage.com',
      password: 'Customer@123',
      phone: '9123456789',
      role: 'customer',
    });

    console.log('Creating services...');
    const createdServices = await Service.insertMany(services);

    console.log('Generating slots for the next 3 days for each service...');
    for (const service of createdServices) {
      await ensureSlotsForService(service._id, 3);
    }

    console.log('\n✅ Seed complete!\n');
    console.log('Admin login    -> email: admin@kineticage.com    | password: Admin@123');
    console.log('Customer login -> email: customer@kineticage.com | password: Customer@123');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seed();
