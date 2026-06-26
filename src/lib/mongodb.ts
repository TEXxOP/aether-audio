import mongoose from 'mongoose';

/**
 * Global cache so HMR in dev doesn't open a new connection on every request.
 * Mongoose's own buffering means models defined before connect still work.
 */
type MongooseCache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };

const globalCache = globalThis as unknown as {
  _aetherMongoose?: MongooseCache;
};

const cache: MongooseCache = globalCache._aetherMongoose ?? { conn: null, promise: null };

/**
 * Connect to MongoDB (server-side only). Throws a clear error if the URI is
 * missing so misconfiguration is obvious instead of silent.
 */
export async function dbConnect(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      'MONGODB_URI is not set. Copy .env.example to .env.local and add your Atlas connection string.'
    );
  }

  if (cache.conn) return cache.conn;

  if (!cache.promise) {
    const opts: mongoose.ConnectOptions = {
      bufferCommands: true,
      maxPoolSize: 10,
    };
    cache.promise = mongoose.connect(uri, opts).then((m) => m);
  }

  try {
    cache.conn = await cache.promise;
  } catch (err) {
    cache.promise = null;
    throw err;
  }

  globalCache._aetherMongoose = cache;
  return cache.conn;
}
