/**
 * Seed script — run with: npm run seed
 * Creates demo users (student, company, admin) and sample data
 */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/User');
const Company = require('../models/Company');
const JobOffer = require('../models/JobOffer');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to DB...');

  // Clear existing data
  await User.deleteMany({});
  await Company.deleteMany({});
  await JobOffer.deleteMany({});

  // Admin
  const admin = await User.create({
    name: 'Platform Admin',
    email: 'admin@gmail.com',
    password: 'AZER1234',
    role: 'admin'
  });

  // Student
  const student = await User.create({
    name: 'Ahmed Khalil',
    email: 'ahmed@ofppt.ma',
    password: 'password123',
    role: 'student',
    skills: ['AutoCAD', 'SolidWorks', 'PLC', 'Maintenance', 'Electricity'],
    city: 'Casablanca',
    specialization: 'Electromécanique',
    profileComplete: 75
  });

  // Company user + profile
  const companyUser = await User.create({
    name: 'Tech Solutions HR',
    email: 'company@gmail.com',
    password: 'password1234',
    role: 'company'
  });

  const company = await Company.create({
    user: companyUser._id,
    companyName: 'Tech Solutions',
    description: 'Leading IT company in Casablanca specializing in web development and cloud solutions.',
    location: 'Casablanca',
    industry: 'Information Technology',
    website: 'https://techsolutions.ma',
    verified: true
  });

  // Job Offers
  await JobOffer.create([
    {
      title: 'Web Developer Intern',
      description: 'Join our dynamic team to build modern web applications using React and Node.js.',
      skills: ['HTML', 'CSS', 'JavaScript', 'React'],
      company: company._id,
      type: 'Internship',
      city: 'Casablanca',
      status: 'active'
    },
    {
      title: 'UI/UX Designer Intern',
      description: 'Design beautiful user interfaces for our client applications.',
      skills: ['Figma', 'Adobe XD', 'UI/UX'],
      company: company._id,
      type: 'Internship',
      city: 'Casablanca',
      status: 'active'
    }
  ]);

  console.log('\n✅ Seed completed!');
  console.log('📧 Admin:   admin@gmail.com       / AZER1234');
  console.log('📧 Student: ahmed@ofppt.ma       / password123');
  console.log('📧 Company: company@gmail.com    / password1234\n');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
