import mongoose from 'mongoose';

/**
 * Connects to MongoDB using Mongoose.
 * MONGODB_URI must be provided via environment variables.
 */
export async function connectDatabase(): Promise<void> {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error('MONGODB_URI is not defined in environment variables. Please check your .env file.');
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ Failed to connect to MongoDB', error);
    // Re-throw to prevent the server from starting without a DB connection
    throw error;
  }
}

