const mongoose = require('mongoose');
require('dotenv').config();

const testConnection = async () => {
  console.log('Testing MongoDB connection...');
  console.log('MongoDB URI:', process.env.MONGODB_URI);
  
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected Successfully!');
    
    // Test creating a collection
    const testSchema = new mongoose.Schema({ name: String });
    const Test = mongoose.model('Test', testSchema);
    
    await Test.create({ name: 'test' });
    console.log('✅ Can write to database');
    
    await Test.deleteMany({});
    console.log('✅ Can delete from database');
    
    console.log('\n🎉 Database is working perfectly!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.log('\n📝 Troubleshooting:');
    console.log('1. Make sure MongoDB is installed');
    console.log('2. Run: net start MongoDB (as Administrator)');
    console.log('3. Or use MongoDB Atlas instead');
    process.exit(1);
  }
};

testConnection();