"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("./config/env.js");
const app_js_1 = __importDefault(require("./app.js"));
const db_js_1 = require("./config/db.js");
const PORT = process.env.PORT || 5000;
// MongoDB Connection & Local Server Start
const connectDBAndStartServer = async () => {
    try {
        await (0, db_js_1.connectToDatabase)();
        console.log("MongoDB Connected");
        app_js_1.default.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown database error";
        console.error("Database connection failed:", message);
        process.exit(1);
    }
};
connectDBAndStartServer();
//# sourceMappingURL=index.js.map