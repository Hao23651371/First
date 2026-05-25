import mongoose from 'mongoose';

const MONGODB_URI =
  process.env.MONGODB_URI ?? 'mongodb://localhost:27017/freshfruit';

// Cache connection in development to avoid reconnecting on every hot-reload
const g = global as typeof global & {
  _mongooseConn?: typeof mongoose;
  _mongoosePromise?: Promise<typeof mongoose>;
};

let cached = g._mongooseConn;
let cachedPromise = g._mongoosePromise;

export async function connectDB(): Promise<typeof mongoose> {
  if (cached) return cached;

  if (!cachedPromise) {
    cachedPromise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
    g._mongoosePromise = cachedPromise;
  }

  cached = await cachedPromise;
  g._mongooseConn = cached;
  return cached;
}

export default connectDB;
