import dotenv from "dotenv";
dotenv.config({ quiet: true });

import express from "express";
import cors from "cors";
import { connectDB } from "./config/database.js";
import authRoutes from "./routes/auth-route.js";
import homeRoutes from "./routes/home-route.js";

const app = express();
const PORT = process.env.PORT || 9000;

connectDB();

app.use(express.json());
app.use(cors());
app.use("/v1/api", authRoutes);
app.use("/v1/api", homeRoutes);

app.listen(PORT, (err) => {
  if (err) console.log(err);
  console.log(`Server started at port ${PORT}`);
});
