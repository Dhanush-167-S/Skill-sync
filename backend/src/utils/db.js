const mongoose = require("mongoose");

async function connectToDB() {
  await mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("Database is connected successfully!");
    })
    .catch((err) => {
      console.log("Unable to connect to database : ", err);
    });
}

module.exports = connectToDB;
