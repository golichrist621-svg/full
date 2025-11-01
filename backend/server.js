const express = require("express");
const { connect } = require("mongoose");
const connectDB = require("./config/db");
const dotenv = require("dotenv").config();
const app = express();

// Définir le port
const port = process.env.PORT || 5000;  // si tu veux, tu peux changer 5000

// Connexion à la base de données
connectDB();

//Middleware qui permet de traiter les données de la Request
app.use(express.json());
app.use(express.urlencoded({ extended: false}));

app.use("/post", require("./routes/post.routes"));


// Démarrage du serveur
app.listen(port, () => console.log("🚀 Le serveur a démarré sur le port " + port));
