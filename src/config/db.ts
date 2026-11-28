import dns from "node:dns";
import mongoose from "mongoose";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var __accesspathMongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = globalThis.__accesspathMongooseCache ?? {
  conn: null,
  promise: null,
};

globalThis.__accesspathMongooseCache = cached;

/**
 * Connects to MongoDB using a global connection cache so serverless
 * invocations reuse warm connections instead of opening one per request.
 */
export async function connectToDatabase(): Promise<typeof mongoose> {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error("MONGO_URI is missing in environment variables.");
  }

  if (!process.env.VERCEL) {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(mongoUri, {
        serverSelectionTimeoutMS: 10000,
      })
      .then((instance) => {
        cached.conn = instance;
        return instance;
      })
      .catch((error: unknown) => {
        cached.promise = null;
        throw error;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
