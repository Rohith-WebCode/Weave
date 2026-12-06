import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";

import documentRoutes from "./routes/documentRoutes.js";

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }))

app.use(express.json());

app.use("/api/documents", documentRoutes);

app.get("/", (req, res) => {
  res.send("Hello, World!");
  
});




export default app;