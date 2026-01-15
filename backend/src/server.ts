import dotenv from 'dotenv';
import { createApp } from './app';
import { connectDatabase } from './config/database';

// Load environment variables from .env file
dotenv.config();

const app = createApp();

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';

async function startServer() {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`Server is running on http://${HOST}:${PORT}`);
    });
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
}

startServer();
