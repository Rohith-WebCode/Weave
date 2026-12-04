import dotenv from "dotenv";
dotenv.config();
import express from "express";

import documentRoutes from "./routes/documentRoutes.js";

const app = express();

app.use(express.json());

app.use("/api/documents", documentRoutes);

app.get("/", (req, res) => {
  res.send("Hello, World!");
  
});




export default app;