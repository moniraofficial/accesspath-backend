import mongoose from "mongoose";
interface MongooseCache {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
}
declare global {
    var __accesspathMongooseCache: MongooseCache | undefined;
}
/**
 * Connects to MongoDB using a global connection cache so serverless
 * invocations reuse warm connections instead of opening one per request.
 */
export declare function connectToDatabase(): Promise<typeof mongoose>;
export {};
//# sourceMappingURL=db.d.ts.map