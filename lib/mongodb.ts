import mongoose from "mongoose";

type MongooseGlobal = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var mongooseGlobal: MongooseGlobal | undefined;
}

const cached: MongooseGlobal = global.mongooseGlobal ?? {
  conn: null,
  promise: null,
};

if (!global.mongooseGlobal) {
  global.mongooseGlobal = cached;
}

export function isMongoConfigured() {
  return true;
}

function getMongoUri() {
  const mongoUri = process.env.MONGODB_URI ?? "mongodb://localhost:27017/inriski";

  if (!mongoUri) {
    throw new Error("Please define MONGODB_URI in your environment variables");
  }

  return mongoUri;
}

export async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(getMongoUri(), {
      bufferCommands: false,
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}