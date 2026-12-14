require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../model/userSchema');

(async () => {
  await connectDB();
  try {
    if (await User.exists({ role: 'ADMIN' })) {
      console.log('ADMIN already exists');
    } else {
      const { ADMIN_NAME: name, ADMIN_EMAIL: email, ADMIN_PASSWORD: password, ADMIN_AGE: age } = process.env;
      await User.create({ name, email, password, age, role: 'ADMIN' });
      console.log('ADMIN created');
    }
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
  await mongoose.disconnect();
})();
