import app from "./src/app.js";
import connectDB from "./src/config/db.js";


import dns from 'node:dns'
dns.setServers(['8.8.8.8', '1.1.1.1'])



connectDB();

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
})