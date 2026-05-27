import dotenv from "dotenv";
import express from "express";
import cors from "cors";


import equityRoutes from "./routes/equityRoutes";
import realEstateRoutes from "./routes/realestateRoutes";
import { verifyService } from "./middleware/authMiddleware";


dotenv.config();

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.use("/api/equity",verifyService , equityRoutes);
app.use("/api/real-estate",verifyService , realEstateRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});