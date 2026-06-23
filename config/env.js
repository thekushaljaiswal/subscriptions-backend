import { config } from 'dotenv';

// 1. Load the correct .env file based on the environment
config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });

// 2. Export all environment variables cleanly in a single block
export const {
 PORT,
 NODE_ENV,
 DB_URI,
 JWT_SECRET,
 JWT_EXPIRES_IN
} = process.env;