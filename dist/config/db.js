"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectToDatabase = connectToDatabase;
const node_dns_1 = __importDefault(require("node:dns"));
const mongoose_1 = __importDefault(require("mongoose"));
const cached = globalThis.__accesspathMongooseCache ?? {
    conn: null,
    promise: null,
};
globalThis.__accesspathMongooseCache = cached;
/**
 * Connects to MongoDB using a global connection cache so serverless
 * invocations reuse warm connections instead of opening one per request.
 */
async function connectToDatabase() {
    if (cached.conn && mongoose_1.default.connection.readyState === 1) {
        return cached.conn;
    }
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
        throw new Error("MONGO_URI is missing in environment variables.");
    }
    if (!process.env.VERCEL) {
        node_dns_1.default.setServers(["8.8.8.8", "1.1.1.1"]);
    }
    if (!cached.promise) {
        cached.promise = mongoose_1.default
            .connect(mongoUri, {
            serverSelectionTimeoutMS: 10000,
        })
            .then((instance) => {
            cached.conn = instance;
            return instance;
        })
            .catch((error) => {
            cached.promise = null;
            throw error;
        });
    }
    cached.conn = await cached.promise;
    return cached.conn;
}
//# sourceMappingURL=db.js.map