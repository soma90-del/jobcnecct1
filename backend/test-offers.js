const mongoose = require('mongoose');
const JobOffer = require('./models/JobOffer');
const Company = require('./models/Company');
const dotenv = require('dotenv');
dotenv.config();

const testOffers = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to DB...');

  const offers = await JobOffer.find({});
  console.log(`\nFound ${offers.length} job offers in database:\n`);

  if (offers.length === 0) {
    console.log('❌ No offers found in database');
    
    // Check if companies exist
    const companies = await Company.find({});
    console.log(`Found ${companies.length} companies in database`);
    
    if (companies.length === 0) {
      console.log('❌ No companies found - need to seed database first');
    }
  } else {
    offers.forEach(o => {
      console.log(`- ${o.title} (${o.status}) - Company: ${o.company}`);
    });
  }

  process.exit(0);
};

testOffers().catch(err => { console.error(err); process.exit(1); });
