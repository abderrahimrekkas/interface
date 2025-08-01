import dotenv from "dotenv";
dotenv.config(); // doit être AVANT tout usage de process.env

import express from "express";
import {connectDB} from "./lib/db.js";
import blogRoutes from "./route/blogRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

console.log("process.env.MONGO_URL =", process.env.MONGO_URL); // pour debug

app.use(express.json());
app.use('/api/blog', blogRoutes);

connectDB();

app.listen(PORT, () => {
  console.log(`✅ Serveur lancé sur le port ${PORT}`);
});
