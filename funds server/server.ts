import dotenv from "dotenv";
import express from "express";
import cors from "cors";

import fundsRoutes from "./routes/fundsRoutes";
import { verifyService } from "./middleware/authMiddleware";

dotenv.config();

const app = express();
const port = 3002;

app.use(cors());
app.use(express.json());

app.use("/api/funds", verifyService, fundsRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
