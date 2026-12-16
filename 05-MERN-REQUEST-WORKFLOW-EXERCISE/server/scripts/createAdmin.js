require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../model/userSchema");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    if (await User.exists({ role: "ADMIN" })) {
      console.log("An ADMIN already exists");
    } else {
      const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_AGE } = process.env;
      await User.create({
        name: ADMIN_NAME, email: ADMIN_EMAIL, password: ADMIN_PASSWORD,
        age: ADMIN_AGE, role: "ADMIN",
      });
      console.log("ADMIN created");
    }
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
