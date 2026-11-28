import "./config/env.js";

import app from "./app.js";
import { connectToDatabase } from "./config/db.js";

const PORT = process.env.PORT || 5000;

// MongoDB Connection & Local Server Start
const connectDBAndStartServer = async (): Promise<void> => {
  try {
    await connectToDatabase();
    console.log("MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown database error";
    console.error("Database connection failed:", message);
    process.exit(1);
  }
};

connectDBAndStartServer();
