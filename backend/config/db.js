const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    mongoose.set('strictQuery', false);
    mongoose.connect(process.env.MONGO_URI, () => console.log("MongoDB connecté avec succès"));
  } catch (error) {
    console.error("Erreur de connexion à la base de données:", error);
    process.exit();
  }
};

module.exports = connectDB;